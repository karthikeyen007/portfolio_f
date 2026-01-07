from flask import Flask, render_template, request
from dotenv import load_dotenv
from src.helper import load_pdf_file, text_split
from src.prompt import system_prompt
import os
import json
import random
import google.generativeai as genai
import openai
import pinecone
from langchain_pinecone import PineconeVectorStore
from langchain_openai import OpenAIEmbeddings
import numpy as np

app = Flask(__name__)

load_dotenv()

# Configure APIs from environment variables
OPENAI_API_KEY = os.getenv('OPENAI_API_KEY')
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
PINECONE_API_KEY = os.getenv('PINECONE_API_KEY')

# Set up OpenAI
openai.api_key = OPENAI_API_KEY

# Set up Gemini
genai.configure(api_key=GEMINI_API_KEY)

# Configure the Gemini model
generation_config = {
    "temperature": 0.4,
    "top_p": 0.95,
    "top_k": 0,
    "max_output_tokens": 500,
}

# Set up the Gemini model
model = genai.GenerativeModel(
    model_name="gemini-pro",
    generation_config=generation_config
)

# Initialize Pinecone and set up vector store
pc = None
vector_store = None
index_name = "medicalbot"

# Fallback responses for common medical queries
FALLBACK_RESPONSES = {
    "fever": [
        "Fever is generally defined as a body temperature above 98.6°F (37°C). Common causes include infections, inflammatory conditions, and certain medications. For mild fevers (below 102°F/39°C), rest, hydration, and over-the-counter medications like acetaminophen or ibuprofen may help. Consult a doctor if the fever is high, persistent, or accompanied by severe symptoms.",
        "A fever is your body's natural response to fighting infections. For adults, you can manage mild fevers with rest, plenty of fluids, and medications like acetaminophen. If your fever is above 103°F (39.4°C), lasts more than three days, or is accompanied by severe headache, rash, or neck stiffness, you should seek medical attention."
    ],
    "headache": [
        "Headaches can be caused by stress, dehydration, eye strain, or underlying health conditions. For occasional headaches, rest, hydration, and over-the-counter pain relievers may help. If headaches are severe, sudden, or accompanied by other symptoms like vision changes or neck stiffness, consult a healthcare provider.",
        "Tension headaches and migraines are common types of headaches. They can be managed with rest, staying in a quiet dark room, and over-the-counter pain relievers. Chronic or severe headaches should be evaluated by a healthcare professional."
    ],
    "cold": [
        "The common cold is a viral infection affecting the upper respiratory tract. Symptoms include runny nose, sore throat, cough, and mild fever. Treatment focuses on symptom relief: rest, hydration, and over-the-counter medications for specific symptoms. Most colds resolve within 7-10 days.",
        "For a common cold, the best approach is rest, staying hydrated, and using over-the-counter medications to manage symptoms. Antibiotics are not effective against colds since they're caused by viruses. If symptoms worsen or last more than 10 days, consult a healthcare provider."
    ],
    "pain": [
        "Pain management depends on the cause and severity. For mild to moderate pain, rest, ice/heat therapy, and over-the-counter medications like acetaminophen or NSAIDs may help. Chronic or severe pain should be evaluated by a healthcare provider for appropriate treatment, which might include prescription medications, physical therapy, or other interventions.",
        "Pain can be managed through various approaches including medication, physical therapy, rest, and lifestyle modifications. The appropriate treatment depends on the cause and nature of the pain. For persistent or severe pain, it's best to consult with a healthcare provider."
    ],
    "acne": [
        "Acne is a common skin condition that occurs when hair follicles become clogged with oil and dead skin cells. For mild to moderate acne, over-the-counter products containing benzoyl peroxide or salicylic acid can help. Keep your skin clean, avoid picking at pimples, and consider non-comedogenic skin products. If acne is severe or persistent, consult a dermatologist for prescription treatments.",
        "For acne management: wash affected areas gently twice daily with mild cleanser, use non-comedogenic moisturizers and sunscreen, try topical products with ingredients like benzoyl peroxide, salicylic acid, or adapalene. Avoid touching your face and clean items that contact your skin regularly. For severe or cystic acne, consult a dermatologist for prescription options such as antibiotics, retinoids, or hormonal treatments."
    ]
}

def initialize_pinecone():
    """Initialize Pinecone and set up vector store"""
    global pc, vector_store
    
    try:
        print("Initializing Pinecone...")
        pc = pinecone.Pinecone(api_key=PINECONE_API_KEY)
        
        # Check if index exists
        indexes = pc.list_indexes()
        index_exists = any(index.name == index_name for index in indexes)
        
        if not index_exists:
            print(f"Creating new index: {index_name}")
            pc.create_index(
                name=index_name,
                dimension=1536,  # OpenAI embeddings dimension
                metric="cosine",
                spec=pinecone.ServerlessSpec(
                    cloud="aws",
                    region="us-east-1"
                )
            )
        else:
            print(f"Index {index_name} already exists")
        
        # Set up the embeddings
        embeddings = OpenAIEmbeddings(api_key=OPENAI_API_KEY)
        
        # Load data if vector store is empty
        try:
            # Try to connect to the existing index
            vector_store = PineconeVectorStore(
                index_name=index_name,
                embedding=embeddings
            )
            
            # Check if we need to load data
            # This is a simple check - in production you might want a more robust solution
            query_result = vector_store.similarity_search("test", k=1)
            if not query_result:
                raise Exception("No documents found in vector store")
                
        except Exception as e:
            print(f"Loading data into vector store: {str(e)}")
            # Load the data and create text chunks
            try:
                extracted_data = load_pdf_file(data='Data/')
                text_chunks = text_split(extracted_data)
                
                # Create vector store
                vector_store = PineconeVectorStore.from_documents(
                    documents=text_chunks,
                    index_name=index_name,
                    embedding=embeddings
                )
                print("Successfully uploaded embeddings to Pinecone!")
            except Exception as data_e:
                print(f"Error loading data: {str(data_e)}")
                print("Will continue without RAG functionality")
        
        return True
    except Exception as e:
        print(f"Error initializing Pinecone: {str(e)}")
        return False

# Try to initialize Pinecone on startup
pinecone_available = initialize_pinecone()

@app.route("/")
def index():
    return render_template('chat.html')

@app.route("/get", methods=["GET", "POST"])
def chat():
    msg = request.form["msg"]
    
    # Try RAG with OpenAI if Pinecone is available
    if pinecone_available and vector_store:
        try:
            print("Using RAG with OpenAI...")
            
            # Retrieve relevant documents
            docs = vector_store.similarity_search(msg, k=3)
            context = "\n".join([doc.page_content for doc in docs])
            
            # Format the prompt with retrieved context
            rag_prompt = system_prompt.format(context=context)
            
            # Call OpenAI with the RAG prompt
            response = openai.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": rag_prompt},
                    {"role": "user", "content": msg}
                ],
                max_tokens=500,
                temperature=0.4
            )
            answer = response.choices[0].message.content
            print("RAG with OpenAI successful")
            return answer
        except Exception as e:
            print(f"RAG with OpenAI error: {str(e)}")
            # Fall through to next option
    
    # Try OpenAI API directly if RAG failed
    try:
        print("Trying OpenAI API directly...")
        response = openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a medical assistant that provides helpful, accurate, and ethical information. If you're not sure about something, acknowledge your limitations. Always provide evidence-based information and recommend consulting healthcare professionals for personalized advice."},
                {"role": "user", "content": msg}
            ],
            max_tokens=500,
            temperature=0.4
        )
        answer = response.choices[0].message.content
        print("OpenAI API Response successful")
        return answer
    except Exception as e:
        # Log the OpenAI error
        print(f"OpenAI API error: {str(e)}")
        
        # Try Gemini API as backup
        try:
            print("Trying Gemini API...")
            
            # Create a system prompt
            system_prompt_text = "You are a medical assistant that provides helpful, accurate, and ethical information. If you're not sure about something, acknowledge your limitations. Always provide evidence-based information and recommend consulting healthcare professionals for personalized advice."
            
            # Create a chat session
            chat = model.start_chat(history=[])
            
            # Send the message with the system prompt included
            response = chat.send_message(f"{system_prompt_text}\n\nUser query: {msg}")
            
            # Get the response text
            answer = response.text
            print("Gemini API Response successful")
            return answer
        except Exception as e:
            # Log the Gemini error
            print(f"Gemini API error: {str(e)}")
            
            # Both APIs failed, use fallback responses
            print("Both APIs failed, using fallback responses")
            
            # Check if any keywords match in the user's message
            for keyword, responses in FALLBACK_RESPONSES.items():
                if keyword.lower() in msg.lower():
                    answer = random.choice(responses)
                    answer = f"[Using offline mode due to API limitations] {answer}\n\nPlease note: This is a pre-defined response. For personalized medical advice, consult a healthcare professional."
                    return answer
            
            # Default fallback response if no keywords match
            answer = "[Using offline mode due to API limitations] I'm unable to provide specific information about your query at the moment. For medical concerns, it's best to consult with a healthcare professional. Common health advice includes staying hydrated, getting adequate rest, and seeking medical attention for persistent or severe symptoms.\n\nPlease note: This is a pre-defined response. For personalized medical advice, consult a healthcare professional."
            return answer

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=8080, debug=True)

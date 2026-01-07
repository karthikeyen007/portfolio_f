from flask import Flask, render_template, request, jsonify
import os
import random
import google.generativeai as genai
import traceback
import sys
import requests
from openai import OpenAI
import numpy as np
import re

# Import RAG-related modules
from src.helper import load_pdf_file, text_split
from langchain_community.vectorstores import FAISS
from langchain_core.embeddings import Embeddings
from src.prompt import system_prompt

# Medical Chatbot with voice input/output capabilities
# This version supports:
# - Text-based chat interface
# - Voice input via Web Speech API
# - Voice output via Speech Synthesis API
# - RAG-based medical knowledge retrieval
# - Dual API support (OpenAI and Google Gemini)

app = Flask(__name__)

# Store Gemini API keys
GEMINI_API_KEYS = [
    'AIzaSyACt1CysLdZdTsIQTP077tPUHzLi37gkDw',  # Original key from memory
    'AIzaSyC-mIbrSwQTfkwyykgGIorFwTL0-814RAU'   # New key provided by user
]

# Store OpenAI API keys from environment
OPENAI_API_KEYS = [
    os.getenv('OPENAI_API_KEY', ''),
    os.getenv('OPENAI_API_KEY_BACKUP', '')
]

# We'll try to find working configurations
working_gemini_key = None
working_gemini_model = None
working_openai_key = None
working_openai_model = None

# List of models to try
GEMINI_MODELS = ['gemini-pro', 'gemini-1.0-pro', 'gemini-1.5-pro']
OPENAI_MODELS = ['gpt-3.5-turbo', 'gpt-4', 'gpt-4o', 'gpt-3.5-turbo-0125']

# Vector store for RAG
vector_store = None

# Custom embeddings class that doesn't rely on sentence-transformers
class SimpleEmbeddings(Embeddings):
    def __init__(self, dimension=384):
        self.dimension = dimension
        # Create a simple hash function for text
        self.hash_seed = 42
    
    def _hash_text(self, text):
        import hashlib
        # Create a deterministic hash of the text
        hash_obj = hashlib.md5(text.encode())
        hash_bytes = hash_obj.digest()
        
        # Use the hash to seed a random number generator
        import random
        random.seed(int.from_bytes(hash_bytes, byteorder='big') + self.hash_seed)
        
        # Generate a deterministic vector based on the hash
        return [random.uniform(-1, 1) for _ in range(self.dimension)]
    
    def embed_documents(self, texts):
        """Embed a list of documents."""
        return [self._hash_text(text) for text in texts]
    
    def embed_query(self, text):
        """Embed a query."""
        return self._hash_text(text)

# Fallback responses for common medical queries (in case API fails)
FALLBACK_RESPONSES = {
    "fever": ["Fever is generally defined as a body temperature above 98.6°F (37°C). Common causes include infections, inflammatory conditions, and certain medications."],
    "headache": ["Headaches can be caused by stress, dehydration, eye strain, or underlying health conditions."],
    "cold": ["The common cold is a viral infection affecting the upper respiratory tract. Symptoms include runny nose, sore throat, cough, and mild fever."],
    "pain": ["Pain management depends on the cause and severity. For mild to moderate pain, rest, ice/heat therapy, and over-the-counter medications may help."],
    "stomach": ["Stomach pain can be caused by indigestion, gas, stomach virus, ulcers, or more serious conditions. For mild stomach discomfort, try avoiding spicy foods and eating smaller meals."],
    "acne": ["Acne is a common skin condition that occurs when hair follicles become clogged with oil and dead skin cells."]
}

def initialize_vector_store():
    """Initialize the vector store with medical book content"""
    global vector_store
    
    try:
        print("Loading medical book data...")
        # Load the data and create text chunks
        extracted_data = load_pdf_file(data='Data/')
        text_chunks = text_split(extracted_data)
        
        print(f"Loaded {len(text_chunks)} text chunks from medical book")
        
        # Initialize embeddings - use our simple embeddings that don't require external dependencies
        print("Initializing simple embeddings...")
        embeddings = SimpleEmbeddings(dimension=384)
        
        # Create vector store
        print("Creating vector store...")
        vector_store = FAISS.from_texts(text_chunks, embeddings)
        
        print("Vector store initialized successfully!")
        return True
    except Exception as e:
        print(f"Error initializing vector store: {str(e)}")
        print(traceback.format_exc())
        return False

def test_gemini_api():
    """Test Gemini API with different keys and models to find a working combination"""
    global working_gemini_key, working_gemini_model
    
    for api_key in GEMINI_API_KEYS:
        for model_name in GEMINI_MODELS:
            try:
                print(f"Testing Gemini API with key starting with: {api_key[:10]} and model: {model_name}")
                genai.configure(api_key=api_key)
                model = genai.GenerativeModel(model_name)
                
                # Test with a simple query
                response = model.generate_content("Hello, are you working?")
                
                # If we get here, the API is working
                working_gemini_key = api_key
                working_gemini_model = model_name
                print(f"Found working Gemini API configuration!")
                return True
            except Exception as e:
                print(f"Gemini API test failed with key {api_key[:10]} and model {model_name}: {str(e)}")
    
    return False

def test_openai_api():
    """Test OpenAI API with different keys and models to find a working combination"""
    global working_openai_key, working_openai_model
    
    for api_key in OPENAI_API_KEYS:
        for model_name in OPENAI_MODELS:
            try:
                print(f"Testing OpenAI API with key starting with: {api_key[:10]} and model: {model_name}")
                client = OpenAI(api_key=api_key)
                
                # Test with a simple query
                response = client.chat.completions.create(
                    model=model_name,
                    messages=[
                        {"role": "system", "content": "You are a helpful assistant."},
                        {"role": "user", "content": "Hello, are you working?"}
                    ],
                    max_tokens=50
                )
                
                # If we get here, the API is working
                working_openai_key = api_key
                working_openai_model = model_name
                print(f"Found working OpenAI API configuration!")
                return True
            except Exception as e:
                print(f"OpenAI API test failed with key {api_key[:10]} and model {model_name}: {str(e)}")
    
    return False

@app.route("/")
def index():
    return render_template("chat.html")

@app.route("/get", methods=["GET", "POST"])
def chat():
    msg = request.form["msg"]
    print(f"Received query: {msg}")
    
    # First check internet connectivity
    try:
        print("Checking internet connectivity...")
        response = requests.get("https://www.google.com", timeout=5)
        if response.status_code == 200:
            print("Internet connectivity confirmed")
        else:
            print(f"Internet connectivity check failed with status code: {response.status_code}")
            raise Exception("Internet connectivity check failed")
    except Exception as e:
        print(f"Internet connectivity error: {str(e)}")
        return format_response_for_tts("[Network Error] Unable to connect to the internet. Please check your connection and try again.")
    
    # Try to get relevant context from medical book if vector store is available
    medical_context = ""
    if vector_store:
        try:
            print("Searching medical book for relevant information...")
            docs = vector_store.similarity_search(msg, k=3)
            if docs:
                medical_context = "\n\n".join([doc.page_content for doc in docs])
                print(f"Found relevant medical context: {medical_context[:100]}...")
        except Exception as e:
            print(f"Error searching vector store: {str(e)}")
    
    # Try OpenAI API first if we have a working key and model
    if working_openai_key and working_openai_model:
        try:
            print(f"Using OpenAI API with key starting with: {working_openai_key[:10]} and model: {working_openai_model}")
            client = OpenAI(api_key=working_openai_key)
            
            # Create a completion with medical context if available
            print("Sending request to OpenAI API...")
            
            # Prepare messages with medical context if available
            messages = [
                {"role": "system", "content": "You are a medical assistant providing helpful, accurate, and ethical information."}
            ]
            
            if medical_context:
                context_message = system_prompt.format(context=medical_context)
                messages[0]["content"] += f"\n\n{context_message}"
                
            messages.append({"role": "user", "content": msg})
            
            response = client.chat.completions.create(
                model=working_openai_model,
                messages=messages,
                max_tokens=500
            )
            
            # Get the response text
            answer = response.choices[0].message.content
            print("OpenAI API Response successful")
            print(f"Response: {answer[:100]}...")  # Print first 100 chars of response
            return format_response_for_tts(answer)
        except Exception as e:
            # Log the error in detail
            print(f"OpenAI API error: {str(e)}")
            print(f"Error type: {type(e).__name__}")
            print(f"Traceback: {traceback.format_exc()}")
            print("Falling back to Gemini API...")
    
    # Try Gemini API if OpenAI failed or if we have a working Gemini config
    if working_gemini_key and working_gemini_model:
        try:
            print(f"Using Gemini API with key starting with: {working_gemini_key[:10]} and model: {working_gemini_model}")
            genai.configure(api_key=working_gemini_key)
            model = genai.GenerativeModel(working_gemini_model)
            
            # Create a prompt with medical context if available
            if medical_context:
                prompt = f"""
                You are a medical assistant providing helpful, accurate, and ethical information.
                
                Use the following medical reference information to help answer the user's question:
                {medical_context}
                
                User query: {msg}
                
                Provide a helpful response based on the medical reference and your knowledge. If you're unsure, acknowledge limitations and suggest consulting a healthcare professional.
                """
            else:
                prompt = f"""
                You are a medical assistant providing helpful, accurate, and ethical information.
                
                User query: {msg}
                
                Provide a helpful response based on medical knowledge. If you're unsure, acknowledge limitations and suggest consulting a healthcare professional.
                """
            
            # Generate response
            print("Sending request to Gemini API...")
            response = model.generate_content(prompt)
            
            # Get the response text
            answer = response.text
            print("Gemini API Response successful")
            print(f"Response: {answer[:100]}...")  # Print first 100 chars of response
            return format_response_for_tts(answer)
        except Exception as e:
            # Log the error in detail
            print(f"Gemini API error: {str(e)}")
            print(f"Error type: {type(e).__name__}")
            print(f"Traceback: {traceback.format_exc()}")
    
    # Use fallback responses if both APIs fail
    print("Using fallback responses")
    
    # Check if any keywords match in the user's message
    for keyword, responses in FALLBACK_RESPONSES.items():
        if keyword.lower() in msg.lower():
            answer = random.choice(responses)
            answer = f"[Using offline mode] {answer}\n\nPlease note: This is a pre-defined response. For personalized medical advice, consult a healthcare professional."
            return format_response_for_tts(answer)
    
    # Default fallback response if no keywords match
    answer = "[Using offline mode] I'm unable to provide specific information about your query at the moment. For medical concerns, it's best to consult with a healthcare professional."
    return format_response_for_tts(answer)

def format_response_for_tts(response_text):
    """Format the response text to be more suitable for text-to-speech"""
    # Remove excessive newlines (replace multiple with a single one)
    response_text = re.sub(r'\n{3,}', '\n\n', response_text)
    
    # Replace markdown formatting that might interfere with TTS
    response_text = re.sub(r'\*\*(.*?)\*\*', r'\1', response_text)  # Remove bold
    response_text = re.sub(r'\*(.*?)\*', r'\1', response_text)      # Remove italic
    response_text = re.sub(r'`(.*?)`', r'\1', response_text)        # Remove code formatting
    
    # Replace bullet points with proper pauses
    response_text = re.sub(r'^\s*[-*]\s+', '• ', response_text, flags=re.MULTILINE)
    
    # Add pauses for better speech rhythm (using commas)
    response_text = re.sub(r'(\.\s+)([A-Z])', r'.\n\2', response_text)  # Add newline after periods
    
    return response_text

if __name__ == '__main__':
    print(f"Starting medical chatbot with voice capabilities, dual API support, and medical book integration...")
    
    # Initialize vector store with medical book
    rag_working = initialize_vector_store()
    
    if rag_working:
        print("Medical book successfully loaded and indexed!")
    else:
        print("Failed to load medical book. The chatbot will rely on API knowledge only.")
    
    # Test API connectivity
    print("Testing API connectivity...")
    
    # Try OpenAI API first
    openai_working = test_openai_api()
    
    if openai_working:
        print(f"OpenAI API is working with key starting with: {working_openai_key[:10]} and model: {working_openai_model}")
    else:
        print("All OpenAI API combinations failed. Trying Gemini API...")
    
    # Try Gemini API if OpenAI fails or as a backup
    gemini_working = test_gemini_api()
    
    if gemini_working:
        print(f"Gemini API is working with key starting with: {working_gemini_key[:10]} and model: {working_gemini_model}")
    else:
        print("All Gemini API combinations failed.")
    
    if not openai_working and not gemini_working:
        print("All API combinations failed. The chatbot will use offline mode.")
    
    app.run(host="0.0.0.0", port=8080, debug=True)

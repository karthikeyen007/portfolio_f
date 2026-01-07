from flask import Flask, render_template, request, jsonify
import os
import random
import google.generativeai as genai
import traceback
import sys
import requests
import re

# Import RAG-related modules
from src.helper import load_pdf_file, text_split

app = Flask(__name__)

# Store Gemini API key
GEMINI_API_KEY = 'AIzaSyACt1CysLdZdTsIQTP077tPUHzLi37gkDw'
GEMINI_MODEL = 'gemini-1.5-pro'

# Medical book content
medical_content = []

# Fallback responses for common medical queries
FALLBACK_RESPONSES = {
    "fever": ["Fever is generally defined as a body temperature above 98.6°F (37°C). Common causes include infections, inflammatory conditions, and certain medications."],
    "headache": ["Headaches can be caused by stress, dehydration, eye strain, or underlying health conditions."],
    "cold": ["The common cold is a viral infection affecting the upper respiratory tract. Symptoms include runny nose, sore throat, cough, and mild fever."],
    "pain": ["Pain management depends on the cause and severity. For mild to moderate pain, rest, ice/heat therapy, and over-the-counter medications may help."],
    "stomach": ["Stomach pain can be caused by indigestion, gas, stomach virus, ulcers, or more serious conditions. For mild stomach discomfort, try avoiding spicy foods and eating smaller meals."],
    "acne": ["Acne is a common skin condition that occurs when hair follicles become clogged with oil and dead skin cells."]
}

def initialize_medical_content():
    """Initialize the medical content from the book"""
    global medical_content
    try:
        print("Loading medical book data...")
        extracted_data = load_pdf_file(data='Data/')
        medical_content = text_split(extracted_data)
        print("Medical content loaded successfully!")
        return True
    except Exception as e:
        print(f"Error loading medical content: {str(e)}")
        return False

@app.route("/")
def index():
    return render_template("voice_chat.html")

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
    
    # Try Gemini API with medical book context
    try:
        print(f"Using Gemini API with model: {GEMINI_MODEL}")
        genai.configure(api_key=GEMINI_API_KEY)
        model = genai.GenerativeModel(GEMINI_MODEL)
        
        # Get relevant context from medical book if available
        context = ""
        if medical_content:
            print("Finding relevant medical book content...")
            # Simple keyword matching for now
            relevant_chunks = []
            keywords = msg.lower().split()
            for chunk in medical_content:
                if any(keyword in chunk.lower() for keyword in keywords):
                    relevant_chunks.append(chunk)
            if relevant_chunks:
                context = "\n".join(relevant_chunks[:2])  # Use top 2 relevant chunks
        
        # Create a prompt with medical book context
        prompt = f"""You are a medical assistant providing helpful, accurate, and ethical information.

Context from medical literature:
{context}

User query: {msg}

Please provide a clear, natural response based on the medical knowledge above. Focus on being helpful and accurate. If unsure, acknowledge limitations and suggest consulting a healthcare professional. 

Important:
1. Speak naturally, as if having a conversation
2. Do not mention HTML tags or technical terms
3. Structure the response for easy understanding
4. Include relevant medical terminology when appropriate
"""
        
        # Generate response
        print("Sending request to Gemini API...")
        response = model.generate_content(prompt)
        
        # Get the response text
        answer = response.text
        print("Gemini API Response successful")
        print(f"Response: {answer[:100]}...")
        return format_response_for_tts(answer)
    except Exception as e:
        print(f"Gemini API error: {str(e)}")
        print(f"Error type: {type(e).__name__}")
        print(f"Traceback: {traceback.format_exc()}")
    
    # Use fallback responses if API fails
    print("Using fallback responses")
    
    # Check if any keywords match in the user's message
    for keyword, responses in FALLBACK_RESPONSES.items():
        if keyword.lower() in msg.lower():
            answer = random.choice(responses)
            return format_response_for_tts(answer)
    
    # Default fallback response if no keywords match
    answer = "I'm unable to provide specific information about your query at the moment. For medical concerns, it's best to consult with a healthcare professional."
    return format_response_for_tts(answer)

def format_response_for_tts(response_text):
    """Format the response text to be more suitable for text-to-speech"""
    # Remove any HTML tags that might have slipped through
    response_text = re.sub(r'<[^>]+>', '', response_text)
    
    # Remove excessive newlines
    response_text = re.sub(r'\n{3,}', '\n\n', response_text)
    
    # Remove markdown formatting
    response_text = re.sub(r'\*\*(.*?)\*\*', r'\1', response_text)
    response_text = re.sub(r'\*(.*?)\*', r'\1', response_text)
    response_text = re.sub(r'`(.*?)`', r'\1', response_text)
    
    # Replace bullet points with natural pauses
    response_text = re.sub(r'^\s*[-*]\s+', '• ', response_text, flags=re.MULTILINE)
    
    # Add pauses for better speech rhythm
    response_text = re.sub(r'(\.\s+)([A-Z])', r'. \2', response_text)
    
    # Clean up any remaining special characters
    response_text = re.sub(r'[^\w\s.,;?!-]', ' ', response_text)
    
    # Remove multiple spaces
    response_text = re.sub(r'\s+', ' ', response_text).strip()
    
    return response_text

if __name__ == '__main__':
    print(f"Starting enhanced medical chatbot with voice capabilities...")
    
    # Initialize medical book content
    content_loaded = initialize_medical_content()
    if content_loaded:
        print("Medical book successfully loaded!")
    else:
        print("Failed to load medical book. The chatbot will rely on API knowledge only.")
    
    app.run(host="127.0.0.1", port=5000, debug=True)

from flask import Flask, render_template, request, jsonify
import os
import random
import google.generativeai as genai
import traceback
import sys
import requests
import numpy as np
import re

# Import RAG-related modules
from src.helper import load_pdf_file, text_split

app = Flask(__name__)

# Configure Gemini API
GEMINI_API_KEY = 'AIzaSyACt1CysLdZdTsIQTP077tPUHzLi37gkDw'
genai.configure(api_key=GEMINI_API_KEY)

# List of models to try in order of preference
GEMINI_MODELS = ['gemini-pro', 'gemini-1.0-pro', 'gemini-1.5-pro']

# Store medical book content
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

def load_medical_content():
    """Load and process medical book content"""
    global medical_content
    try:
        print("Loading medical book data...")
        # Load the data and create text chunks
        extracted_data = load_pdf_file(data='Data/')
        medical_content = text_split(extracted_data)
        print("Medical content loaded successfully!")
        return True
    except Exception as e:
        print(f"Error loading medical content: {str(e)}")
        return False

def find_relevant_content(query):
    """Find relevant content from the medical book based on keyword matching"""
    relevant_chunks = []
    query_words = set(query.lower().split())
    
    for chunk in medical_content:
        chunk_words = set(chunk.lower().split())
        # Calculate word overlap
        if len(query_words.intersection(chunk_words)) > 0:
            relevant_chunks.append(chunk)
    
    return relevant_chunks[:3]  # Return top 3 most relevant chunks

def test_gemini_model(model_name):
    """Test if a specific Gemini model is working"""
    try:
        model = genai.GenerativeModel(model_name)
        response = model.generate_content("Test message")
        return model if response.text else None
    except Exception as e:
        print(f"Error testing {model_name}: {str(e)}")
        return None

def find_working_model():
    """Find a working Gemini model"""
    for model_name in GEMINI_MODELS:
        print(f"Testing {model_name}...")
        model = test_gemini_model(model_name)
        if model:
            print(f"Successfully connected to {model_name}")
            return model, model_name
    return None, None

@app.route("/")
def index():
    return render_template('chat.html')

@app.route("/get", methods=["GET", "POST"])
def chat():
    msg = request.form["msg"]
    
    # Find relevant content from medical book
    relevant_content = find_relevant_content(msg)
    context = "\n".join(relevant_content) if relevant_content else ""
    
    try:
        # Try using Gemini API
        if 'working_model' in globals():
            # Create prompt with medical book context
            prompt = f"""You are a medical assistant providing helpful, accurate, and ethical information.

Reference medical knowledge:
{context}

User query: {msg}

Using the provided medical knowledge and your general medical expertise, provide a helpful response. If the reference knowledge is relevant, incorporate it into your response. If you're unsure about anything, acknowledge your limitations and suggest consulting a healthcare professional."""
            
            # Generate response
            print("Sending request to Gemini API...")
            response = working_model.generate_content(prompt)
            
            # Get the response text
            answer = response.text
            print("Gemini API Response successful")
            return answer
            
    except Exception as e:
        # Log the error in detail
        print(f"Gemini API error: {str(e)}")
        print(f"Error type: {type(e).__name__}")
        print(f"Traceback: {traceback.format_exc()}")
    
    # Use fallback responses if API fails
    print("Using fallback responses")
    
    # Check if any keywords match in the user's message
    for keyword, responses in FALLBACK_RESPONSES.items():
        if keyword.lower() in msg.lower():
            answer = random.choice(responses)
            if context:
                answer += f"\n\nAdditional information from medical reference:\n{context}"
            return f"[Using offline mode] {answer}\n\nPlease note: For personalized medical advice, consult a healthcare professional."
    
    # Default fallback response if no keywords match
    answer = "[Using offline mode] I'm unable to provide specific information about your query at the moment. For medical concerns, it's best to consult with a healthcare professional."
    if context:
        answer += f"\n\nHowever, here is some relevant information from our medical reference:\n{context}"
    return answer

if __name__ == '__main__':
    print("Starting enhanced medical chatbot...")
    print("Loading medical book data...")
    
    # Load medical content
    if load_medical_content():
        print("Medical book successfully loaded!")
    else:
        print("Failed to load medical book. The chatbot will rely on API knowledge only.")
    
    # Find working Gemini model
    print("Testing Gemini API models...")
    working_model, working_model_name = find_working_model()
    
    if working_model:
        print(f"Using Gemini model: {working_model_name}")
    else:
        print("All Gemini models failed. The chatbot will use offline mode only.")
    
    app.run(host="0.0.0.0", port=8080, debug=True)

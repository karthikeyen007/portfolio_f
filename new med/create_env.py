# Script to create a properly formatted .env file
import os

# API Keys - Get from environment variables
new_openai_api_key = os.getenv('OPENAI_API_KEY', 'your-openai-key-here')
# The new Pinecone API key provided by the user
new_pinecone_api_key = os.getenv('PINECONE_API_KEY', 'your-pinecone-key-here')
gemini_api_key = os.getenv('GEMINI_API_KEY', 'your-gemini-key-here')

with open('.env', 'w') as f:
    f.write(f'PINECONE_API_KEY={new_pinecone_api_key}\n')
    f.write(f'OPENAI_API_KEY={new_openai_api_key}\n')
    f.write(f'GEMINI_API_KEY={gemini_api_key}\n')

print("Created .env file successfully with your updated API keys")

import os
import sys

# Add the backend root directory to python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from dotenv import load_dotenv
load_dotenv()

from app.core.config import settings
from app.services.gemini_service import gemini_service

def run_test():
    print("--------------------------------------------------")
    print("Poko AI Gemini Connection Test")
    print("--------------------------------------------------")
    
    # Check if GEMINI_API_KEY is configured
    api_key = settings.gemini_api_key or os.getenv("GEMINI_API_KEY")
    if not api_key or not api_key.strip() or api_key in ["YOUR_API_KEY_HERE", "your_gemini_api_key_here"]:
        print("[-] Error: GEMINI_API_KEY is not configured in backend/.env!")
        print("    Please add your Google Studio API key inside the .env file.")
        sys.exit(1)
        
    print(f"[+] Found GEMINI_API_KEY setting (Length: {len(api_key)})")
    print("[+] Sending test content 'Hello Gemini' to model gemini-2.5-flash...")
    
    try:
        response = gemini_service.test_gemini_connection()
        print("[+] SUCCESS! Response received from Gemini API:")
        print("--------------------------------------------------")
        print(response)
        print("--------------------------------------------------")
    except Exception as e:
        print(f"[-] FAILED: An error occurred during connection test:\n{str(e)}")
        sys.exit(1)

if __name__ == "__main__":
    run_test()

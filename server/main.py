from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

# CORS (Allow frontend access)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# OpenRouter API Key (or Gemini if you use it)
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")

# Request Models
class FileGroup(BaseModel):
    files: list

class SummaryRequest(BaseModel):
    summary: str

# Generate test case summaries
@app.post("/generate-summaries")
async def generate_summaries(data: FileGroup):
    MAX_PROMPT_LENGTH = 120000  # token limit buffer

    # Concatenate files content but truncate if too long
    combined_files_content = "\n\n".join(data.files)
    if len(combined_files_content) > MAX_PROMPT_LENGTH:
        combined_files_content = combined_files_content[:MAX_PROMPT_LENGTH] + "\n\n...[truncated]"

    prompt = (
        "You are an expert test case generator.\n\n"
        "Given the following source code files, generate a list of 3-5 test case summaries "
        "explaining what each test would verify. Just return the summaries:\n\n"
        + combined_files_content
    )

    try:
        response = requests.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {OPENROUTER_API_KEY}",
                "Content-Type": "application/json"
            },
            json={
            "model": "gpt-4o-mini",
            "messages": [
                {"role": "user", "content": prompt}
            ]
        }
        )
        
        # Log the full response for debugging
        print("OpenRouter Response:", response.status_code, response.text)
        
        if response.status_code != 200:
            return {"error": f"OpenRouter API error: {response.status_code} - {response.text}"}
            
        result = response.json()
        
        if 'error' in result:
            return {"error": f"OpenRouter API error: {result['error']}"}
            
        if 'choices' not in result or not result['choices']:
            return {"error": f"Invalid response format: {result}"}
            
        summaries_raw = result['choices'][0]['message']['content']
        summaries = summaries_raw.strip().split("\n")
        summaries = [s.strip("- ").strip() for s in summaries if s.strip()]
        return {"summaries": summaries}

    except requests.exceptions.RequestException as e:
        return {"error": f"Network error: {str(e)}"}
    except KeyError as e:
        return {"error": f"Invalid response format: missing {str(e)}"}
    except Exception as e:
        return {"error": f"Unexpected error: {str(e)}"}

# Generate actual test case code
@app.post("/generate-code")
async def generate_code(data: SummaryRequest):
    prompt = f"Write a complete test case in code for the following requirement:\n\n{data.summary}\n\nUse best practices and include imports."

    try:
        response = requests.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {OPENROUTER_API_KEY}",
                "Content-Type": "application/json"
            },
            json={
            "model": "gpt-4o-mini",
            "messages": [
                {"role": "user", "content": prompt}
            ]
        }
        )
        code = response.json()['choices'][0]['message']['content']
        return {"code": code}

    except Exception as e:
        return {"error": str(e)}

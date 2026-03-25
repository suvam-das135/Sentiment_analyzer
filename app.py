"""
FastAPI Web Application for Sentiment Analysis
"""

from fastapi import FastAPI, HTTPException
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os

from sentiment_analyzer import analyze

app = FastAPI(
    title="Sentiment Analysis API",
    description="Emotion-based sentiment analysis with detailed insights",
    version="1.0.0"
)

# Enable CORS for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files
static_dir = os.path.join(os.path.dirname(__file__), "static")
if os.path.exists(static_dir):
    app.mount("/static", StaticFiles(directory=static_dir), name="static")


class AnalyzeRequest(BaseModel):
    text: str


class AnalyzeResponse(BaseModel):
    success: bool
    text: str
    word_count: int
    sentiment: dict
    emotions: dict
    emotion_words: dict
    mood_description: str
    summary: dict


@app.get("/", response_class=HTMLResponse)
async def root():
    """Serve the main HTML page."""
    html_path = os.path.join(static_dir, "index.html")
    if os.path.exists(html_path):
        with open(html_path, "r", encoding="utf-8") as f:
            return HTMLResponse(content=f.read())
    return HTMLResponse(content="<h1>Sentiment Analysis UI not found</h1>")


@app.post("/analyze", response_model=AnalyzeResponse)
async def analyze_text(request: AnalyzeRequest):
    """
    Analyze sentiment and emotions in the provided text.

    Returns detailed emotion scores, sentiment classification,
    and word-level analysis.
    """
    if not request.text or not request.text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty")

    result = analyze(request.text)

    if not result.get("success"):
        raise HTTPException(status_code=500, detail="Analysis failed")

    return result


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "sentiment-analysis"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
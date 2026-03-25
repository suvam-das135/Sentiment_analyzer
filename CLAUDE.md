# Sentiment Analysis Tool

A Python web application for analyzing text sentiment and emotions using the AFINN lexicon and NRC Emotion Lexicon.

## Project Structure

```
test_one/
├── app.py                  # FastAPI web application
├── sentiment_analysis.py   # Original CLI tool
├── sentiment_analyzer.py    # Enhanced emotion analysis module
├── requirements.txt        # Python dependencies
├── CLAUDE.md              # This file
└── static/
    ├── index.html         # Web UI
    ├── style.css          # Chic modern styling
    └── app.js             # Frontend logic & charts
```

## Features

- **Emotion Detection**: 8 emotion categories (Joy, Trust, Fear, Surprise, Sadness, Disgust, Anger, Anticipation)
- **Sentiment Analysis**: 5-level sentiment classification (Very Positive, Positive, Neutral, Negative, Very Negative)
- **Visual Dashboard**: Radar chart, bar chart, and sentiment meter
- **Word Analysis**: See which words contribute to each emotion
- **Dark/Light Mode**: Toggle between themes

## Installation

```bash
pip install -r requirements.txt
```

Note: NRCLex requires the NLTK data to be downloaded. It will automatically download on first run.

## Running

```bash
# Start the web server
uvicorn app:app --reload

# Or run directly
python app.py
```

Then open http://localhost:8000 in your browser.

## API Endpoints

### `POST /analyze`
Analyze text for sentiment and emotions.

**Request:**
```json
{
  "text": "I love this beautiful day!"
}
```

**Response:**
```json
{
  "success": true,
  "text": "I love this beautiful day!",
  "word_count": 5,
  "sentiment": {
    "label": "POSITIVE",
    "score": 3.0,
    "confidence": 100.0
  },
  "emotions": {
    "primary_emotion": "joy",
    "emotion_scores": {
      "joy": { "score": 33.33, "count": 2, "normalized": 33.33 },
      ...
    }
  },
  "emotion_words": {
    "joy": ["love", "beautiful"],
    ...
  },
  "mood_description": "The text expresses happiness and positive emotions.",
  "summary": {
    "primary_emotion": "joy",
    "sentiment": "POSITIVE",
    "confidence": 33.33
  }
}
```

### `GET /health`
Health check endpoint.

## Libraries Used

- **FastAPI** - Web framework
- **AFINN** - Sentiment polarity scoring
- **NRCLex** - Emotion lexicon analysis
- **Chart.js** - Frontend visualizations
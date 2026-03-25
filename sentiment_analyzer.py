"""
Enhanced Sentiment Analysis Module
Provides emotion-based analysis using NRCLex and sentiment polarity using AFINN
"""

from afinn import Afinn
from nrclex import NRCLex
from typing import Dict, List, Any


# Emotion definitions with descriptions
EMOTIONS = {
    "joy": {"emoji": "😊", "color": "#FFD93D", "description": "Happiness, pleasure, delight"},
    "trust": {"emoji": "🤝", "color": "#6BCB77", "description": "Confidence, faith, reliance"},
    "fear": {"emoji": "😰", "color": "#4D96FF", "description": "Anxiety, concern, worry"},
    "surprise": {"emoji": "😲", "color": "#9B59B6", "description": "Astonishment, amazement"},
    "sadness": {"emoji": "😢", "color": "#5DADE2", "description": "Sorrow, grief, melancholy"},
    "disgust": {"emoji": "🤢", "color": "#27AE60", "description": "Repulsion, aversion"},
    "anger": {"emoji": "😠", "color": "#E74C3C", "description": "Rage, frustration, irritation"},
    "anticipation": {"emoji": "🤔", "color": "#F39C12", "description": "Expectation, curiosity"}
}


def analyze_emotions(text: str) -> Dict[str, Any]:
    """
    Analyze emotions in text using NRCLex.

    Args:
        text: Input text to analyze

    Returns:
        Dictionary with emotion scores and details
    """
    nrc = NRCLex(text)

    # Get raw emotion counts
    emotion_counts = nrc.raw_emotion_scores

    # Get affect frequencies (normalized 0-1)
    affect_frequencies = nrc.affect_frequencies

    # Calculate emotion scores (normalized)
    total_emotions = sum(emotion_counts.values()) if emotion_counts else 1

    emotion_scores = {}
    for emotion in EMOTIONS:
        raw_count = emotion_counts.get(emotion, 0)
        frequency = affect_frequencies.get(emotion, 0.0)
        emotion_scores[emotion] = {
            "score": round(frequency * 100, 2),
            "count": raw_count,
            "normalized": round(raw_count / total_emotions * 100, 2) if total_emotions > 0 else 0
        }

    # Find primary emotion
    primary_emotion = max(emotion_scores.keys(), key=lambda e: emotion_scores[e]["score"]) if total_emotions > 0 else "neutral"

    return {
        "primary_emotion": primary_emotion,
        "emotion_details": EMOTIONS[primary_emotion],
        "emotion_scores": emotion_scores
    }


def analyze_sentiment(text: str) -> Dict[str, Any]:
    """
    Analyze sentiment polarity using AFINN.

    Args:
        text: Input text to analyze

    Returns:
        Dictionary with sentiment details
    """
    afinn = Afinn()
    score = afinn.score(text)

    # Classify sentiment
    if score > 3:
        label = "VERY POSITIVE"
        confidence = min(score / 5, 1.0)
    elif score > 0.5:
        label = "POSITIVE"
        confidence = min(score / 3, 1.0)
    elif score < -3:
        label = "VERY NEGATIVE"
        confidence = min(abs(score) / 5, 1.0)
    elif score < -0.5:
        label = "NEGATIVE"
        confidence = min(abs(score) / 3, 1.0)
    else:
        label = "NEUTRAL"
        confidence = 1.0 - min(abs(score), 0.5)

    return {
        "label": label,
        "score": round(score, 2),
        "confidence": round(confidence * 100, 2)
    }


def get_emotion_words(text: str) -> Dict[str, List[str]]:
    """
    Extract words associated with each emotion.

    Args:
        text: Input text to analyze

    Returns:
        Dictionary mapping emotions to associated words
    """
    nrc = NRCLex(text)

    emotion_words = {emotion: [] for emotion in EMOTIONS}

    # Get word-emotion associations
    for word, emotions in nrc.affect_dict.items():
        for emotion in emotions:
            if emotion in emotion_words:
                emotion_words[emotion].append(word)

    # Remove duplicates and limit
    for emotion in emotion_words:
        emotion_words[emotion] = list(set(emotion_words[emotion]))[:10]

    return emotion_words


def analyze(text: str) -> Dict[str, Any]:
    """
    Perform comprehensive sentiment and emotion analysis.

    Args:
        text: Input text to analyze

    Returns:
        Complete analysis results
    """
    if not text or not text.strip():
        return {
            "error": "No text provided",
            "success": False
        }

    # Perform analyses
    emotion_result = analyze_emotions(text)
    sentiment_result = analyze_sentiment(text)
    emotion_words = get_emotion_words(text)

    # Word count
    word_count = len(text.split())

    # Determine overall mood description
    primary = emotion_result["primary_emotion"]
    sentiment_label = sentiment_result["label"]

    mood_descriptions = {
        "joy": "The text expresses happiness and positive emotions.",
        "trust": "The text conveys confidence and reliability.",
        "fear": "The text expresses anxiety or concern.",
        "surprise": "The text contains unexpected elements.",
        "sadness": "The text expresses sorrow or melancholy.",
        "disgust": "The text shows aversion or strong disapproval.",
        "anger": "The text expresses frustration or irritation.",
        "anticipation": "The text shows expectation or curiosity."
    }

    return {
        "success": True,
        "text": text,
        "word_count": word_count,
        "sentiment": sentiment_result,
        "emotions": emotion_result,
        "emotion_words": emotion_words,
        "mood_description": mood_descriptions.get(primary, "Unable to determine mood."),
        "summary": {
            "primary_emotion": primary,
            "sentiment": sentiment_label,
            "confidence": emotion_result["emotion_scores"][primary]["score"]
        }
    }


if __name__ == "__main__":
    # Test the analyzer
    test_texts = [
        "I love this beautiful day! The sun is shining and I feel amazing.",
        "I'm so frustrated with this terrible service. It makes me angry!",
        "The unexpected news surprised everyone in the room."
    ]

    for text in test_texts:
        print(f"\nText: {text}")
        result = analyze(text)
        print(f"Primary Emotion: {result['emotions']['primary_emotion']}")
        print(f"Sentiment: {result['sentiment']['label']} ({result['sentiment']['score']})")
        print("-" * 50)
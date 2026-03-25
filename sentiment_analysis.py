from afinn import Afinn

def analyze_sentiment(text):
    """
    Analyzes the sentiment of the given text.

    Args:
        text (str): The input text to analyze

    Returns:
        dict: Contains 'label' (POSITIVE/NEGATIVE/NEUTRAL) and 'score' (sentiment strength)
    """
    afinn = Afinn()
    score = afinn.score(text)

    # Classify sentiment (-5 to 5 scale)
    if score > 0.5:
        label = "POSITIVE"
    elif score < -0.5:
        label = "NEGATIVE"
    else:
        label = "NEUTRAL"

    return {
        'label': label,
        'score': round(score, 2),
        'text': text
    }

def main():
    # Example usage
    print("=== Sentiment Analysis Tool ===\n")

    # Get user input
    user_text = input("Enter text to analyze (or 'quit' to exit):\n> ")

    while user_text.lower() != 'quit':
        if user_text.strip():
            result = analyze_sentiment(user_text)
            print(f"\nSentiment: {result['label']}")
            print(f"Score: {result['score']} (range: -5 to 5)")
            print()

        user_text = input("Enter text to analyze (or 'quit' to exit):\n> ")

    print("Goodbye!")

if __name__ == "__main__":
    main()

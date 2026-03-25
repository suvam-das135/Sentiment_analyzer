# 🧠 Sentiment Analyzer

A beautiful, modern web application that analyzes text sentiment, detects emotions, and provides comprehensive mood insights. Built with **Flask**, **Chart.js**, and a stunning glassmorphism UI.

![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20Linux%20%7C%20MacOS-blue)
![Python](https://img.shields.io/badge/Python-3.8%2B-blue)
![License](https://img.shields.io/badge/License-MIT-green)

![Dashboard Preview](https://placehold.co/800x450/1a1a2e/667eea?text=Sentiment+Analyzer+Dashboard)

## ✨ Features

### 📊 Sentiment Analysis
- **Multi-dimensional Sentiment Scoring** - Score from Very Negative (-5) to Very Positive (+5)
- **Sentiment Meter** - Visual scale showing where your text falls
- **Word Count Tracking** - Real-time word count as you type
- **Instant Analysis** - Results appear immediately after entering text

### 🎭 Emotion Detection
- **7 Core Emotions** - Joy, Trust, Fear, Surprise, Sadness, Disgust, Anger
- **Emotion Grid** - Visual breakdown of all detected emotions
- **Percentage Scores** - See the intensity of each emotion
- **Emotion Words** - Identify words that trigger specific emotions

### 📈 Interactive Charts
- **Radar Chart** - Visualize all emotions on a spider web diagram
- **Bar Chart** - Compare emotion intensities side-by-side
- **Real-time Updates** - Charts refresh automatically with new analysis

### 🎨 Beautiful UI/UX
- **Glassmorphism Design** - Modern frosted glass aesthetic
- **Animated Background** - Smooth, breathing gradient orbs
- **Dark & Light Themes** - Toggle between themes seamlessly
- **Responsive Layout** - Works on desktop and mobile devices
- **Smooth Animations** - Elegant transitions and micro-interactions

### 💭 Mood Insights
- **Contextual Mood Descriptions** - Poetry-inspired insights about your text's emotional state
- **Color-coded Sentiment** - Visual indicators for sentiment categories
- **Rich Formatting** - Beautiful typography and layout

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Python** | Backend logic and API endpoints |
| **Flask** | Web framework and routing |
| **Chart.js** | Beautiful interactive charts |
| **HTML5** | Semantic markup and structure |
| **CSS3** | Glassmorphism styling and animations |
| **JavaScript** | Client-side interaction and API calls |

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- A modern web browser (Chrome, Firefox, Safari, or Edge)

### Installation

1. **Clone or download** this repository
2. **Navigate** to the project directory:
   ```bash
   cd test_one
   ```

3. **Create virtual environment** (optional but recommended):
   ```bash
   python -m venv venv
   ```

4. **Activate virtual environment**:
   ```bash
   # Windows
   venv\Scripts\activate

   # Linux/Mac
   source venv/bin/activate
   ```

5. **Install dependencies**:
   ```bash
   pip install flask
   ```

6. **Run the application**:
   ```bash
   python app.py
   ```

7. **Open your browser** and navigate to:
   ```
   http://127.0.0.1:8000/
   ```

## 📋 API Endpoints

### POST `/api/analyze`
Analyze sentiment and emotions in provided text.

**Request Body:**
```json
{
  "text": "Your text here..."
}
```

**Response:**
```json
{
  "summary": {
    "sentiment_label": "positive",
    "sentiment_score": 0.75,
    "confidence": 85.2,
    "word_count": 150
  },
  "sentiment": {
    "label": "positive",
    "score": 3.2
  },
  "emotions": {
    "primary_emotion": "joy",
    "emotion_scores": {
      "joy": {"score": 65, "name": "Joy"},
      "trust": {"score": 45, "name": "Trust"}
    }
  },
  "mood_description": "Your text feels..."
}
```

## 🎨 Customization

### Changing Colors
Edit `static/style.css` and modify the CSS variables:

```css
:root {
    --primary: #667eea;      /* Main brand color */
    --secondary: #764ba2;    /* Accent color */
    --success: #48bb78;      /* Positive sentiment */
    --danger: #f56565;       /* Negative sentiment */
}
```

### Adjusting Animation Speeds
```css
--transition-fast: 0.15s ease;
--transition-normal: 0.3s ease;
--transition-slow: 0.5s ease;
```

## 📱 Browser Support

| Browser | Version |
|---------|---------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- **Emotion AI API** - For powerful emotion detection
- **Chart.js** - For beautiful charting
- **The design inspiration** - From various glassmorphism UI galleries

## 📮 Contact

For questions or support, please open an issue in this repository.

---

**Built with ❤️ using Flask and Chart.js**

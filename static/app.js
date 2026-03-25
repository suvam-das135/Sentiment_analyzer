// Sentiment Analyzer - Frontend Logic

// Emotion definitions
const EMOTIONS = {
    joy: { emoji: "😊", color: "#FFD93D", name: "Joy" },
    trust: { emoji: "🤝", color: "#6BCB77", name: "Trust" },
    fear: { emoji: "😰", color: "#4D96FF", name: "Fear" },
    surprise: { emoji: "😲", color: "#9B59B6", name: "Surprise" },
    sadness: { emoji: "😢", color: "#5DADE2", name: "Sadness" },
    disgust: { emoji: "🤢", color: "#1ABC9C", name: "Disgust" },
    anger: { emoji: "😠", color: "#E74C3C", name: "Anger" },
    anticipation: { emoji: "🤔", color: "#F39C12", name: "Anticipation" }
};

const SENTIMENT_STYLES = {
    "VERY POSITIVE": { bg: "#27AE60", color: "white" },
    "POSITIVE": { bg: "#6BCB77", color: "white" },
    "NEUTRAL": { bg: "#F1C40F", color: "#1a1a2e" },
    "NEGATIVE": { bg: "#E74C3C", color: "white" },
    "VERY NEGATIVE": { bg: "#C0392B", color: "white" }
};

const MOOD_DESCRIPTIONS = {
    joy: "The text expresses happiness and positive emotions. The writer appears to be in an uplifting mood.",
    trust: "The text conveys confidence, reliability, and a sense of security. The writer shows trust-related sentiments.",
    fear: "The text expresses anxiety, worry, or concern. The writer may be feeling apprehensive.",
    surprise: "The text contains unexpected elements or reactions. The writer appears surprised.",
    sadness: "The text expresses sorrow, grief, or melancholy. The writer seems to be in a somber mood.",
    disgust: "The text shows aversion or strong disapproval. The writer appears to be feeling repulsed.",
    anger: "The text expresses frustration, irritation, or rage. The writer seems upset or annoyed.",
    anticipation: "The text shows expectation, curiosity, or looking forward to something. The writer appears hopeful."
};

// Chart instances
let radarChart = null;
let barChart = null;

// DOM Elements
const textInput = document.getElementById('text-input');
const wordCount = document.getElementById('word-count');
const analyzeBtn = document.getElementById('analyze-btn');
const loadingState = document.getElementById('loading');
const errorState = document.getElementById('error');
const resultsSection = document.getElementById('results');
const themeToggle = document.getElementById('theme-toggle');

// Theme handling
themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.dataset.theme;
    document.body.dataset.theme = currentTheme === 'light' ? '' : 'light';
    updateChartColors();
});

// Word count update
textInput.addEventListener('input', () => {
    const words = textInput.value.trim().split(/\s+/).filter(w => w.length > 0).length;
    wordCount.textContent = `${words} word${words !== 1 ? 's' : ''}`;
});

// Analyze button
analyzeBtn.addEventListener('click', analyze);

// Keyboard shortcut
textInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        analyze();
    }
});

async function analyze() {
    const text = textInput.value.trim();

    if (!text) {
        showError("Please enter some text to analyze.");
        return;
    }

    // Show loading state
    analyzeBtn.disabled = true;
    analyzeBtn.querySelector('.btn-content').classList.add('hidden');
    analyzeBtn.querySelector('.btn-loader').classList.remove('hidden');

    loadingState.classList.remove('hidden');
    resultsSection.classList.add('hidden');
    errorState.classList.add('hidden');

    try {
        const response = await fetch('/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail || 'Analysis failed');
        }

        const data = await response.json();
        displayResults(data);

    } catch (error) {
        console.error('Error:', error);
        showError(error.message || "Failed to analyze text. Please try again.");
    } finally {
        analyzeBtn.disabled = false;
        analyzeBtn.querySelector('.btn-content').classList.remove('hidden');
        analyzeBtn.querySelector('.btn-loader').classList.add('hidden');
        loadingState.classList.add('hidden');
    }
}

function showError(message) {
    document.getElementById('error-message').textContent = message;
    errorState.classList.remove('hidden');
    resultsSection.classList.add('hidden');
    loadingState.classList.add('hidden');
}

function displayResults(data) {
    const primaryEmotion = data.emotions.primary_emotion;
    const emotionDetails = EMOTIONS[primaryEmotion] || { emoji: "😐", color: "#94a3b8", name: "Unknown" };

    // Primary emotion card
    const primaryIcon = document.getElementById('primary-icon');
    const primaryLabel = document.getElementById('primary-label');
    const primaryDesc = document.getElementById('primary-desc');
    const primaryScore = document.getElementById('primary-score');

    if (primaryIcon) primaryIcon.textContent = emotionDetails.emoji;
    if (primaryLabel) primaryLabel.textContent = emotionDetails.name;
    if (primaryDesc) primaryDesc.textContent = MOOD_DESCRIPTIONS[primaryEmotion] || "Unable to determine mood.";
    if (primaryScore) primaryScore.textContent = Math.round(data.summary.confidence);

    // Stats row
    const sentimentLabel = document.getElementById('sentiment-label');
    const sentimentScore = document.getElementById('sentiment-score');
    const wordCountResult = document.getElementById('word-count-result');

    if (sentimentLabel) {
        sentimentLabel.textContent = data.sentiment.label;
        const sentimentStyle = SENTIMENT_STYLES[data.sentiment.label] || { bg: "#F1C40F", color: "#1a1a2e" };
        sentimentLabel.style.background = sentimentStyle.bg;
        sentimentLabel.style.color = sentimentStyle.color;
    }

    if (sentimentScore) sentimentScore.textContent = (data.sentiment.score > 0 ? '+' : '') + data.sentiment.score;
    if (wordCountResult) wordCountResult.textContent = data.word_count;

    // Sentiment meter
    const meterNeedle = document.getElementById('meter-needle');
    if (meterNeedle) {
        const score = Math.max(-5, Math.min(5, data.sentiment.score)); // Clamp between -5 and 5
        const position = ((score + 5) / 10) * 100;
        meterNeedle.style.left = `${position}%`;
    }

    // Emotions grid
    updateEmotionsGrid(data.emotions.emotion_scores);

    // Charts
    updateCharts(data.emotions.emotion_scores);

    // Emotion words
    updateEmotionWords(data.emotion_words);

    // Mood description
    const moodDescription = document.getElementById('mood-description');
    if (moodDescription) moodDescription.textContent = data.mood_description;

    // Show results
    resultsSection.classList.remove('hidden');
}

function updateEmotionsGrid(emotionScores) {
    const grid = document.getElementById('emotions-grid');
    if (!grid) return;

    grid.innerHTML = '';

    Object.entries(EMOTIONS).forEach(([key, details]) => {
        const score = emotionScores[key]?.score || 0;
        if (score === 0) return; // Skip emotions with 0 score

        const item = document.createElement('div');
        item.className = 'emotion-item';
        item.innerHTML = `
            <span class="emotion-icon">${details.emoji}</span>
            <span class="emotion-name">${details.name}</span>
            <div class="emotion-bar-container">
                <div class="emotion-bar" style="width: ${Math.min(score, 100)}%; background: ${details.color}"></div>
            </div>
            <span class="emotion-percent">${score.toFixed(1)}%</span>
        `;
        grid.appendChild(item);
    });
}

function updateCharts(emotionScores) {
    const radarCanvas = document.getElementById('radarChart');
    const barCanvas = document.getElementById('barChart');

    if (!radarCanvas || !barCanvas) return;

    const labels = Object.keys(EMOTIONS).map(k => EMOTIONS[k].name);
    const data = Object.keys(EMOTIONS).map(k => emotionScores[k]?.score || 0);
    const colors = Object.keys(EMOTIONS).map(k => EMOTIONS[k].color);

    const isDark = !document.body.dataset.theme || document.body.dataset.theme !== 'light';
    const textColor = isDark ? '#ffffff' : '#1a202c';
    const gridColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';

    // Radar Chart
    if (radarChart) radarChart.destroy();

    const radarCtx = radarCanvas.getContext('2d');
    radarChart = new Chart(radarCtx, {
        type: 'radar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Emotion Score',
                data: data,
                backgroundColor: 'rgba(102, 126, 234, 0.2)',
                borderColor: '#667eea',
                borderWidth: 2,
                pointBackgroundColor: colors,
                pointBorderColor: '#fff',
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                r: {
                    beginAtZero: true,
                    max: Math.max(100, Math.max(...data) + 10),
                    ticks: { color: textColor, backdropColor: 'transparent' },
                    grid: { color: gridColor },
                    pointLabels: { color: textColor, font: { size: 11 } }
                }
            },
            plugins: { legend: { display: false } }
        }
    });

    // Bar Chart
    if (barChart) barChart.destroy();

    const barCtx = barCanvas.getContext('2d');
    barChart = new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Score %',
                data: data,
                backgroundColor: colors,
                borderColor: colors,
                borderWidth: 1,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: Math.max(100, Math.max(...data) + 10),
                    ticks: { color: textColor },
                    grid: { color: gridColor }
                },
                x: {
                    ticks: { color: textColor, maxRotation: 45, minRotation: 45 },
                    grid: { display: false }
                }
            },
            plugins: { legend: { display: false } }
        }
    });
}

function updateChartColors() {
    if (radarChart && barChart) {
        const isDark = !document.body.dataset.theme || document.body.dataset.theme !== 'light';
        const textColor = isDark ? '#ffffff' : '#1a202c';
        const gridColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';

        radarChart.options.scales.r.ticks.color = textColor;
        radarChart.options.scales.r.grid.color = gridColor;
        radarChart.options.scales.r.pointLabels.color = textColor;

        barChart.options.scales.y.ticks.color = textColor;
        barChart.options.scales.y.grid.color = gridColor;
        barChart.options.scales.x.ticks.color = textColor;

        radarChart.update();
        barChart.update();
    }
}

function updateEmotionWords(emotionWords) {
    const container = document.getElementById('emotion-words-grid');
    if (!container) return;

    container.innerHTML = '';

    const hasWords = Object.values(emotionWords).some(words => words.length > 0);

    if (!hasWords) {
        container.innerHTML = '<p style="color: var(--text-muted); text-align: center; width: 100%; padding: 2rem;">✨ No emotion-specific words detected</p>';
        return;
    }

    Object.entries(emotionWords).forEach(([emotion, words]) => {
        if (words.length === 0) return;

        const details = EMOTIONS[emotion];
        const group = document.createElement('div');
        group.className = 'emotion-group';
        group.innerHTML = `
            <div class="emotion-group-header">
                <span>${details.emoji}</span>
                <span>${details.name}</span>
            </div>
            <div class="word-tags">
                ${words.map(word => `<span class="word-tag">${word}</span>`).join('')}
            </div>
        `;
        container.appendChild(group);
    });
}
/**
 * Centralized projects repository for Raj Jadav.
 * Contains verified project identifiers, routes, and baseline metadata.
 */
export const featuredProjectsData = [
  {
    id: "signova-ai",
    slug: "signova-ai",
    route: "/projects/signova-ai",
    title: "Signova AI",
    category: "Computer Vision & AI",
    shortDescription:
      "Real-time assistive computer vision system that translates sign language gestures into text and speech using only a standard RGB webcam—eliminating expensive sensor gloves or depth cameras. Extracts 21 3D hand landmarks per frame via Google MediaPipe, normalizes wrist-relative geometry for distance invariance, and classifies gestures in under 45ms on CPU with a PyTorch sequence model.",
    highlights: [
      "21 3D skeletal landmarks tracked at 24–30 FPS on consumer webcams",
      "Wrist-relative coordinate scaling for lighting and distance invariance",
      "Sub-45ms local CPU inference with temporal window debouncing",
    ],
    tags: ["Computer Vision", "MediaPipe", "PyTorch", "OpenCV", "Python"],
    featured: true,
  },
  {
    id: "voice-transcript-rating",
    slug: "voice-transcript-rating",
    route: "/projects/voice-transcript-rating",
    title: "Voice Transcript Content Rating System",
    category: "Natural Language Processing",
    shortDescription:
      "End-to-end audio intelligence and compliance auditing engine built to replace slow manual call reviews and brittle keyword matching. Ingests multi-format audio through OpenAI Whisper for timestamped transcription, then runs three parallel Transformer heads—sentiment, toxicity, and script compliance—to produce an interpretable 0–100 quality score with second-accurate audit logs.",
    highlights: [
      "OpenAI Whisper ASR with word- and sentence-level timestamps",
      "3 parallel NLP evaluation heads: sentiment, toxicity, and compliance",
      "Weighted 0–100 quality scorecard with structured JSON audit logs",
    ],
    tags: ["NLP", "Whisper ASR", "Transformers", "Sentiment Analysis", "Python"],
    featured: true,
  },
]

export const additionalProjectsData = [
  {
    id: "ai-attendance-system",
    title: "AI Attendance System",
    category: "Computer Vision",
    description: "An AI-based attendance application using computer vision.",
    tags: ["Computer Vision", "Python", "Machine Learning"],
  },
  {
    id: "stock-analysis-ml",
    title: "Stock Analysis ML",
    category: "Predictive Analytics",
    description: "A machine-learning project focused on stock data analysis.",
    tags: ["Machine Learning", "Data Analysis", "Python"],
  },
  {
    id: "voice-based-rag-system",
    title: "Voice-Based RAG System",
    category: "Speech & Retrieval AI",
    description: "A voice-enabled Retrieval-Augmented Generation system that converts speech into text, retrieves relevant information and generates contextual answers.",
    tags: ["Speech-to-Text", "RAG", "NLP", "Python"],
  },
]

// Backwards-compatible export representing featured projects
export const projectsData = featuredProjectsData


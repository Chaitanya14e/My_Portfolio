const featuredProjects = [
  {
    repoName: 'vector_db',
    curatedTitle: 'Vector DB & RAG Engine',
    category: 'Systems & DSA',
    tagline: 'A Java 17 vector database with local document Q&A.',
    description: 'Built an in-memory vector database with REST APIs for indexing, search, and benchmarking. Ollama embeddings power local document Q&A.',
    architectureHighlights: ['HNSW, KD-Tree, and brute-force search', 'Cosine, Euclidean, and Manhattan distance metrics'],
    techStack: ['Java 17', 'HNSW', 'KD-Tree', 'Ollama'],
  },
  {
    repoName: 'NTCCProject',
    curatedTitle: 'Video Anomaly Guard',
    category: 'Computer Vision',
    tagline: 'Flags unusual CCTV events and pinpoints when they happened.',
    description: 'Trained a video anomaly detection pipeline on the UCF Crime dataset. The web app shows confidence scores, timestamps, and flagged events.',
    architectureHighlights: ['YOLOv8 detection and EfficientNet-B0 feature extraction', 'BiGRU and multi-head attention model sequences of video frames'],
    techStack: ['PyTorch', 'YOLOv8', 'EfficientNet-B0', 'BiGRU'],
  },
  {
    repoName: 'Lead-Capture_Platform',
    curatedTitle: 'Lead Capture Platform',
    category: 'AI & LLM',
    tagline: 'An embeddable AI widget with a FastAPI lead-capture backend.',
    description: 'Built at FlyRank AI. The widget can be embedded on external sites and uses grounded AI responses and validated lead-capture endpoints.',
    architectureHighlights: ['Schema-validated API contracts', 'Retrieval-grounded responses and evaluation workflows'],
    techStack: ['Python', 'FastAPI', 'RAG'],
  },
];

export function selectFeaturedProjects(projects) {
  return featuredProjects.map((featured) => {
    const live = projects.find((project) => project.repoName === featured.repoName);
    return { ...live, ...featured };
  });
}

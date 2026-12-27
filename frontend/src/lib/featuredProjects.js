const featuredProjects = [
  {
    repoName: 'vector_db',
    curatedTitle: 'Vector DB & RAG Engine',
    category: 'Systems & DSA',
    tagline: 'A Java 17 vector database with local document Q&A.',
    description:
      'Built an in-memory vector database with REST APIs for indexing, search, and benchmarking. Ollama embeddings power local document Q&A.',
    architectureHighlights: [
      'HNSW, KD-Tree, and brute-force search',
      'Cosine, Euclidean, and Manhattan distance metrics',
    ],
    techStack: ['Java 17', 'HNSW', 'KD-Tree', 'Ollama'],
    imageUrl:
      'https://res.cloudinary.com/gcpfq4il/image/upload/v1798360085/portfolio/projects/vector_db.png',
    githubUrl: 'https://github.com/Chaitanya14e/vector_db',
  },
  {
    repoName: 'AI_Video_Assistant',
    curatedTitle: 'AI Video Assistant',
    category: 'AI & LLM',
    tagline: 'Interactive AI assistant for analyzing and querying video content.',
    description:
      'Built an AI-powered video assistant in JavaScript for processing transcripts, extracting context, and answering grounded questions about videos.',
    architectureHighlights: [
      'Automated video context and transcript extraction',
      'Interactive Q&A interface with grounded responses',
    ],
    techStack: ['JavaScript', 'AI', 'Video Processing', 'RAG'],
    imageUrl:
      'https://res.cloudinary.com/gcpfq4il/image/upload/v1798360086/portfolio/projects/video_assistant.png',
    githubUrl: 'https://github.com/Chaitanya14e/AI_Video_Assistant',
  },
  {
    repoName: 'Kathan-AI-Case-Investigator-Platform',
    curatedTitle: 'Kathan AI Case Investigator',
    category: 'AI & LLM',
    tagline: 'AI-assisted investigation platform correlating statements with digital evidence.',
    description:
      'Breaks statements into time-bound claims and correlates them with digital evidence (CDR, GPS, Wi-Fi, device logs, CCTV) with explainable findings, human review, and a full audit trail.',
    architectureHighlights: [
      'Claim decomposition & evidence correlation engine',
      'Explainable findings, human review & full audit trail',
    ],
    techStack: ['Python', 'AI Agents', 'Evidence Analysis', 'FastAPI'],
    imageUrl:
      'https://res.cloudinary.com/gcpfq4il/image/upload/v1798360088/portfolio/projects/kathan.png',
    githubUrl: 'https://github.com/Chaitanya14e/Kathan-AI-Case-Investigator-Platform',
  },
];

export function selectFeaturedProjects(projects = []) {
  return featuredProjects.map((featured) => {
    const live = projects.find((project) => project.repoName === featured.repoName);
    return { ...live, ...featured };
  });
}

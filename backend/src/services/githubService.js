import { ChatGroq } from '@langchain/groq';
import { env } from '../config/env.js';

const GITHUB_API = 'https://api.github.com';

const RESUME_PROJECT_OVERRIDES = {
  NTCCProject: {
    curatedTitle: 'Video Anomaly Guard',
    tagline: 'AI-powered CCTV surveillance anomaly detection using BiGRU, Multi-Head Attention, YOLOv8, and EfficientNet-B0.',
    description:
      'Designed an end-to-end AI video anomaly detection pipeline trained on the UCF Crime dataset. Combines YOLOv8 object detection and EfficientNet-B0 feature extraction with a BiGRU + Multi-Head Attention temporal model to output anomaly confidence scores, timestamps, and localized event highlighting inside a full-stack React, Express, MongoDB, and Cloudinary web app.',
    architectureHighlights: [
      'BiGRU + Multi-Head Attention temporal modeling trained on UCF Crime dataset',
      'YOLOv8 object detection + EfficientNet-B0 frame feature extraction',
      'Full-stack React, Node.js, Express, MongoDB & Cloudinary video inference pipeline',
    ],
    category: 'Computer Vision',
    techStack: ['PyTorch', 'YOLOv8', 'EfficientNet-B0', 'BiGRU', 'React.js', 'Express.js', 'MongoDB'],
    isFeatured: true,
    isResumeProject: true,
    displayOrder: 1,
  },
  Doc_Analyzer: {
    curatedTitle: 'Doc Analyzer',
    tagline: 'Multimodal PDF & image analyzer with grounded Q&A, Weaviate semantic search, and structured study notes.',
    description:
      'Built a document intelligence application accepting PDF and image uploads, extracting text, and generating structured study notes and downloadable PDFs. Implements document-grounded conversational Q&A and semantic search via FastAPI, Groq, Gemini, and Weaviate, backed by MongoDB metadata and Cloudinary storage.',
    architectureHighlights: [
      'FastAPI + Groq + Gemini multimodal text extraction and note synthesis',
      'Weaviate vector search for document-grounded conversational Q&A',
      'MongoDB metadata indexing with Cloudinary file management and PDF export',
    ],
    category: 'AI & LLM',
    techStack: ['React.js', 'FastAPI', 'Groq', 'Gemini', 'Weaviate', 'MongoDB'],
    isFeatured: true,
    isResumeProject: true,
    displayOrder: 2,
  },
  AI_Video_Assistant: {
    curatedTitle: 'Veloce AI',
    tagline: '1 GB video & YouTube assistant with Whisper transcription, timestamp search, 12+ language summaries, and strict RAG.',
    description:
      'Built a high-throughput video intelligence platform supporting up to 1 GB streamed uploads and YouTube URLs. Combines Groq Whisper transcription, HTTP Range video playback, multilingual summaries across 12+ languages, and a strictly video-grounded Q&A assistant backed by hybrid BM25 retrieval and MongoDB.',
    architectureHighlights: [
      'FastAPI streamed 1 GB video ingestion & HTTP Range playback',
      'Groq Whisper (whisper-large-v3-turbo) + YouTube transcript pipeline',
      'Strict video-grounded RAG with timestamp jumps & 12+ language summaries',
    ],
    category: 'AI & LLM',
    techStack: ['React 19', 'FastAPI', 'Groq Whisper', 'RAG', 'MongoDB', 'Tailwind CSS'],
    isFeatured: true,
    isResumeProject: false,
    displayOrder: 3,
  },
  vector_db: {
    curatedTitle: 'VectorDB & RAG Engine',
    tagline: 'In-memory Java 17 vector database with HNSW, KD-Tree, brute-force search, and local Ollama RAG.',
    description:
      'Engineered an in-memory vector database from scratch in Java 17 featuring HNSW, KD-Tree, and brute-force indexing with Cosine, Euclidean, and Manhattan distance metrics. Exposes REST APIs for vector insertion, deletion, search, benchmarking, and index statistics alongside a document Q&A RAG pipeline powered by Ollama embeddings.',
    architectureHighlights: [
      'Custom HNSW and KD-Tree nearest-neighbor indexing in Java 17',
      'Supports Cosine, Euclidean, and Manhattan similarity metrics with benchmarking',
      'Chunk-based semantic retrieval & local LLM Q&A via Ollama embeddings',
    ],
    category: 'Systems & DSA',
    techStack: ['Java 17', 'HNSW', 'KD-Tree', 'REST API', 'Ollama', 'RAG'],
    isFeatured: false,
    isResumeProject: true,
    displayOrder: 4,
  },
  'Lead-Capture_Platform': {
    curatedTitle: 'Embeddable AI Widget & Lead-Capture Platform',
    tagline: 'Culminating FlyRank AI internship project delivering an embeddable intelligent widget and lead-capture backend.',
    description:
      'Built during the FlyRank AI Backend AI Engineering internship. Implements structured API contracts, task design and prompting, retrieval grounding, evaluation workflows, and an embeddable client widget integrated with a Python/FastAPI lead-capture backend.',
    architectureHighlights: [
      'Clean API contracts and schema-validated lead-capture endpoints',
      'Retrieval-grounded AI response pipeline with evaluation & prompt design',
      'Lightweight embeddable widget built for external web integration',
    ],
    category: 'AI & LLM',
    techStack: ['Python', 'FastAPI', 'LLMs', 'Prompt Engineering', 'RAG', 'REST APIs'],
    isFeatured: true,
    isResumeProject: false,
    displayOrder: 4,
  },
  Portfolio_Chatbot: {
    curatedTitle: 'Conversational AI Portfolio Assistant',
    tagline: 'Domain-grounded portfolio assistant built in Python with retrieval and LLM orchestration.',
    description:
      'Developed an intelligent conversational agent tailored for portfolio Q&A, grounding responses in structured personal knowledge and strict topic boundaries.',
    architectureHighlights: [
      'Python-based conversational orchestration',
      'Grounded Q&A retrieval over portfolio knowledge',
    ],
    category: 'AI & LLM',
    techStack: ['Python', 'LLMs', 'RAG', 'Prompt Engineering'],
    isFeatured: true,
    isResumeProject: false,
    displayOrder: 5,
  },
  Polite_Scraper_Assignment: {
    curatedTitle: 'Polite Rate-Limited Web Scraper',
    tagline: 'Robots.txt-compliant, asynchronous web crawler with structured extraction and polite throttling.',
    description:
      'Engineered a respectful web scraping engine in Python that honors robots.txt directives, applies per-domain rate limiting and exponential backoff, and extracts clean structured content.',
    architectureHighlights: [
      'Automated robots.txt parsing and crawl-delay enforcement',
      'Resilient retry logic with clean structured output extraction',
    ],
    category: 'Backend & APIs',
    techStack: ['Python', 'HTTP', 'Web Scraping', 'Rate Limiting'],
    isFeatured: false,
    isResumeProject: false,
    displayOrder: 6,
  },
  crm_frontend: {
    curatedTitle: 'Robotic Sir CRM Dashboard',
    tagline: 'TypeScript-powered CRM frontend built for student/lead workflows during Robotic Sir mentorship tenure.',
    description:
      'Collaborated on a modern TypeScript CRM web application designed for managing student pipelines, mentorship tracking, and operational workflows.',
    architectureHighlights: [
      'Type-safe TypeScript component architecture',
      'Clean CRM pipeline views and responsive dashboard UI',
    ],
    category: 'Full-Stack',
    techStack: ['TypeScript', 'React.js', 'Tailwind CSS', 'REST APIs'],
    isFeatured: true,
    isResumeProject: false,
    displayOrder: 7,
  },
  FastAPI_Auth: {
    curatedTitle: 'FastAPI JWT Authentication Service',
    tagline: 'Production-ready authentication microservice with JWT tokens, password hashing, and role-based guards.',
    description:
      'Implemented a modular FastAPI authentication backend supporting user registration, secure password hashing, JWT access/refresh flows, and protected route dependencies.',
    architectureHighlights: [
      'JWT-based stateless auth with FastAPI dependency injection',
      'Secure password hashing and schema validation with Pydantic',
    ],
    category: 'Backend & APIs',
    techStack: ['Python', 'FastAPI', 'JWT', 'Pydantic', 'REST APIs'],
    isFeatured: false,
    isResumeProject: false,
    displayOrder: 8,
  },
};

function githubHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'Chaitanya-Portfolio-App',
  };
  if (env.githubToken) {
    headers.Authorization = `Bearer ${env.githubToken}`;
  }
  return headers;
}

async function fetchRepoReadme(owner, repoName) {
  try {
    const res = await fetch(`${GITHUB_API}/repos/${owner}/${repoName}/readme`, {
      headers: githubHeaders(),
    });
    if (!res.ok) return '';
    const data = await res.json();
    if (!data.content) return '';
    return Buffer.from(data.content, 'base64').toString('utf-8').slice(0, 1500);
  } catch {
    return '';
  }
}

async function fetchRepoLanguages(owner, repoName) {
  try {
    const res = await fetch(`${GITHUB_API}/repos/${owner}/${repoName}/languages`, {
      headers: githubHeaders(),
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Object.keys(data);
  } catch {
    return [];
  }
}

async function enrichRepoWithGroq(repo, readmeExcerpt, languages) {
  if (RESUME_PROJECT_OVERRIDES[repo.name]) {
    return RESUME_PROJECT_OVERRIDES[repo.name];
  }

  // Filter out trivial learning exercises from featured status
  const trivialNames = new Set([
    'react-bg_color-app',
    'react-password-generator',
    'React',
    'Nodejs',
    'BackendFrontendPracticeProject',
    'UNVAIN-VAIN-ADULTERATION',
  ]);

  if (!env.groqApiKey) {
    return {
      curatedTitle: repo.name.replace(/[-_]+/g, ' ').trim(),
      tagline: repo.description || `Software engineering repository built with ${repo.language || 'modern web tools'}.`,
      description: repo.description || `Repository ${repo.name} hosted on GitHub.`,
      architectureHighlights: languages.slice(0, 3).map((l) => `Implemented using ${l}`),
      category: 'Full-Stack',
      techStack: languages.length ? languages : [repo.language || 'JavaScript'],
      isFeatured: !trivialNames.has(repo.name),
      isResumeProject: false,
      displayOrder: trivialNames.has(repo.name) ? 90 : 25,
    };
  }

  try {
    const llm = new ChatGroq({
      apiKey: env.groqApiKey,
      model: env.groqFastModel,
      temperature: 0.2,
      maxTokens: 350,
    });

    const prompt = `You are curating a software engineer's portfolio project card.
Given this GitHub repository metadata, generate a clean, professional project title (DO NOT just echo the raw snake_case/camelCase repo name like "Youtube-App-" or "LoanS" — give it a clear engineering title), a 1-sentence tagline, a concise 2-sentence description, 2-3 technical highlights, a category (one of: "AI & LLM", "Backend & APIs", "Full-Stack", "Computer Vision", "Systems & DSA"), and a clean techStack array.

Repo Name: ${repo.name}
Owner: ${repo.owner?.login}
Primary Language: ${repo.language || 'Unknown'}
All Languages: ${languages.join(', ') || 'Unknown'}
GitHub Description: ${repo.description || 'None'}
README Excerpt: ${readmeExcerpt || 'None'}

Respond ONLY with valid JSON matching:
{
  "curatedTitle": "string",
  "tagline": "string",
  "description": "string",
  "architectureHighlights": ["string", "string"],
  "category": "AI & LLM | Backend & APIs | Full-Stack | Computer Vision | Systems & DSA",
  "techStack": ["string"]
}`;

    const response = await llm.invoke(prompt);
    const text = typeof response.content === 'string' ? response.content : JSON.stringify(response.content);
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      const validCategories = ['AI & LLM', 'Backend & APIs', 'Full-Stack', 'Computer Vision', 'Systems & DSA'];
      return {
        curatedTitle: parsed.curatedTitle || repo.name.replace(/[-_]+/g, ' '),
        tagline: parsed.tagline || repo.description || 'Full-stack engineering project.',
        description: parsed.description || repo.description || 'Engineering project built by Chaitanya Arora.',
        architectureHighlights: Array.isArray(parsed.architectureHighlights)
          ? parsed.architectureHighlights.slice(0, 3)
          : [],
        category: validCategories.includes(parsed.category) ? parsed.category : 'Full-Stack',
        techStack: Array.isArray(parsed.techStack) && parsed.techStack.length
          ? parsed.techStack.slice(0, 6)
          : languages.slice(0, 5),
        isFeatured: !trivialNames.has(repo.name),
        isResumeProject: false,
        displayOrder: trivialNames.has(repo.name) ? 80 : 15,
      };
    }
  } catch (err) {
    console.warn(`Groq enrichment fallback for ${repo.name}:`, err.message);
  }

  return {
    curatedTitle: repo.name.replace(/[-_]+/g, ' ').trim(),
    tagline: repo.description || `Engineering project in ${repo.language || 'JavaScript/Python'}.`,
    description: repo.description || `Open-source repository ${repo.name} built by Chaitanya Arora.`,
    architectureHighlights: languages.slice(0, 3).map((l) => `Built with ${l}`),
    category: 'Full-Stack',
    techStack: languages.length ? languages : [repo.language || 'JavaScript'],
    isFeatured: !trivialNames.has(repo.name),
    isResumeProject: false,
    displayOrder: trivialNames.has(repo.name) ? 80 : 30,
  };
}

const EXCLUDED_REPOS = new Set([
  'react-bg_color-app',
  'react-password-generator',
  'React',
  'Nodejs',
  'BackendFrontendPracticeProject',
  'UNVAIN-VAIN-ADULTERATION',
  'Notes_Analyzer',
  'Complaint_Management',
  'FastAPI_CRUD_API',
]);

export async function fetchAndEnrichGithubProjects() {
  const endpoint = env.githubToken
    ? `${GITHUB_API}/user/repos?per_page=100&sort=updated`
    : `${GITHUB_API}/users/${env.githubUsername}/repos?per_page=100&sort=updated`;

  const res = await fetch(endpoint, { headers: githubHeaders() });
  if (!res.ok) {
    throw new Error(`GitHub repos fetch failed: ${res.status} ${res.statusText}`);
  }

  const repos = await res.json();
  // Keep only non-fork, non-empty, substantive repositories (or explicit GITHUB_SELECTED_REPOS if configured)
  const relevantRepos = repos.filter((r) => {
    if (r.fork || r.size <= 0 || EXCLUDED_REPOS.has(r.name)) return false;
    if (env.githubSelectedRepos.length > 0) {
      return env.githubSelectedRepos.includes(r.name);
    }
    return true;
  });

  const enrichedProjects = [];
  for (const repo of relevantRepos) {
    const owner = repo.owner?.login || env.githubUsername;
    const [readme, languages] = await Promise.all([
      RESUME_PROJECT_OVERRIDES[repo.name] ? Promise.resolve('') : fetchRepoReadme(owner, repo.name),
      fetchRepoLanguages(owner, repo.name),
    ]);

    const enriched = await enrichRepoWithGroq(repo, readme, languages);
    enrichedProjects.push({
      repoName: repo.name,
      owner,
      curatedTitle: enriched.curatedTitle,
      tagline: enriched.tagline,
      description: enriched.description,
      architectureHighlights: enriched.architectureHighlights,
      category: enriched.category,
      techStack: enriched.techStack,
      primaryLanguage: repo.language || languages[0] || 'Multi',
      githubUrl: repo.html_url,
      homepageUrl: repo.homepage || '',
      stars: repo.stargazers_count || 0,
      forks: repo.forks_count || 0,
      isFeatured: enriched.isFeatured,
      isResumeProject: enriched.isResumeProject,
      displayOrder: enriched.displayOrder,
      pushedAt: repo.pushed_at ? new Date(repo.pushed_at) : new Date(),
    });
  }

  enrichedProjects.sort((a, b) => a.displayOrder - b.displayOrder);
  return enrichedProjects;
}

function computeStreaks(weeks) {
  const days = [];
  for (const w of weeks) {
    for (const d of w.contributionDays || []) {
      days.push(d);
    }
  }

  let longestStreak = 0;
  let running = 0;
  for (const d of days) {
    if (d.contributionCount > 0) {
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i -= 1) {
    if (days[i].contributionCount > 0) {
      currentStreak += 1;
    } else if (i < days.length - 1) {
      break;
    }
  }

  return { currentStreak, longestStreak };
}

export async function fetchGithubStatsAndCalendar() {
  const query = `
    query($login: String!) {
      user(login: $login) {
        avatarUrl
        url
        bio
        followers { totalCount }
        following { totalCount }
        repositories(privacy: PUBLIC) { totalCount }
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                date
                color
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch(`${GITHUB_API}/graphql`, {
    method: 'POST',
    headers: {
      ...githubHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      variables: { login: env.githubUsername },
    }),
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL failed: ${res.status}`);
  }

  const json = await res.json();
  const user = json?.data?.user;
  if (!user) {
    throw new Error('GitHub user data unavailable in GraphQL response');
  }

  const weeks = user.contributionsCollection?.contributionCalendar?.weeks || [];
  const { currentStreak, longestStreak } = computeStreaks(weeks);

  // Also summarize top languages from user's public repos
  const reposRes = await fetch(`${GITHUB_API}/users/${env.githubUsername}/repos?per_page=100`, {
    headers: githubHeaders(),
  });
  const reposList = reposRes.ok ? await reposRes.json() : [];
  const langCounts = {};
  for (const r of reposList) {
    if (!r.fork && r.language) {
      langCounts[r.language] = (langCounts[r.language] || 0) + 1;
    }
  }
  const totalLang = Object.values(langCounts).reduce((s, n) => s + n, 0) || 1;
  const topLanguages = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({
      name,
      count,
      percentage: Math.round((count / totalLang) * 100),
    }));

  return {
    username: env.githubUsername,
    avatarUrl: user.avatarUrl,
    profileUrl: user.url,
    bio: user.bio || 'Backend AI Engineer & Computer Science Undergraduate',
    publicRepos: user.repositories?.totalCount || reposList.length,
    followers: user.followers?.totalCount || 0,
    following: user.following?.totalCount || 0,
    totalContributions: user.contributionsCollection?.contributionCalendar?.totalContributions || 0,
    currentStreak,
    longestStreak,
    topLanguages,
    weeks: weeks.map((w) => ({
      contributionDays: (w.contributionDays || []).map((d) => ({
        date: d.date,
        count: d.contributionCount,
        color: d.color,
      })),
    })),
    syncedAt: new Date(),
  };
}

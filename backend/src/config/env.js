import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const corsOrigins = [
  ...new Set([
    ...(process.env.CORS_ORIGIN || 'http://localhost:5173')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean),
    'https://chaitanya-arora-portfolio.vercel.app',
  ]),
];

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: corsOrigins.join(','),
  groqApiKey: process.env.GROQ_API_KEY || '',
  groqModel: process.env.GROQ_MODEL || 'qwen/qwen3.8-27b',
  groqFastModel: process.env.GROQ_FAST_MODEL || 'openai/gpt-oss-20b',
  weaviateUrl: (process.env.WEAVIATE_URL || '').replace(/\/+$/, ''),
  weaviateApiKey: process.env.WEAVIATE_API_KEY || '',
  tavilyApiKey: process.env.TAVILY_API_KEY || '',
  cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
  cloudinaryApiKey: process.env.CLOUDINARY_API_KEY || '',
  cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET || '',
  mongodbUri: process.env.MONGODB_URI || '',
  githubToken: process.env.GITHUB_TOKEN || '',
  githubUsername: process.env.GITHUB_USERNAME || 'Chaitanya14e',
  githubSelectedRepos: (process.env.GITHUB_SELECTED_REPOS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
};

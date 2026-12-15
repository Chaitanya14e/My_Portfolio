import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    repoName: { type: String, required: true, unique: true },
    owner: { type: String, default: 'Chaitanya14e' },
    curatedTitle: { type: String, required: true },
    tagline: { type: String, required: true },
    description: { type: String, required: true },
    architectureHighlights: [{ type: String }],
    category: {
      type: String,
      enum: ['AI & LLM', 'Backend & APIs', 'Full-Stack', 'Computer Vision', 'Systems & DSA'],
      default: 'Full-Stack',
    },
    techStack: [{ type: String }],
    primaryLanguage: { type: String },
    githubUrl: { type: String, required: true },
    homepageUrl: { type: String },
    stars: { type: Number, default: 0 },
    forks: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    isResumeProject: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 100 },
    pushedAt: { type: Date },
  },
  { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);

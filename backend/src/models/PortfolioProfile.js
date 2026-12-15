import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    institution: { type: String, required: true },
    degree: { type: String, required: true },
    period: { type: String, required: true },
    grade: { type: String, required: true },
    highlights: [{ type: String }],
  },
  { _id: false }
);

const skillGroupSchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    items: [{ type: String }],
  },
  { _id: false }
);

const portfolioProfileSchema = new mongoose.Schema(
  {
    slug: { type: String, default: 'main', unique: true },
    name: { type: String, required: true },
    roleHeadline: { type: String, required: true },
    tagline: { type: String, required: true },
    summary: { type: String, required: true },
    aboutStory: [{ type: String }],
    location: { type: String, required: true },
    availability: { type: String, default: 'Open to Backend AI & Full-Stack Internships / Roles' },
    contact: {
      email: String,
      phone: String,
      github: String,
      linkedin: String,
    },
    resume: {
      cloudinaryUrl: String,
      previewUrl: String,
      publicId: String,
      updatedAt: Date,
    },
    education: [educationSchema],
    skills: [skillGroupSchema],
    achievements: [{ type: String }],
    areasOfInterest: [{ type: String }],
  },
  { timestamps: true }
);

export const PortfolioProfile = mongoose.model('PortfolioProfile', portfolioProfileSchema);

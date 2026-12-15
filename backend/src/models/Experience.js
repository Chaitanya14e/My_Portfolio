import mongoose from 'mongoose';

const experienceDocSchema = new mongoose.Schema(
  {
    title: String,
    kind: String, // 'certificate' | 'recommendation' | 'offer_letter'
    cloudinaryUrl: String,
    previewUrl: String,
    publicId: String,
    verifyUrl: String,
    credentialId: String,
  },
  { _id: false }
);

const experienceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    role: { type: String, required: true },
    company: { type: String, required: true },
    workMode: { type: String, default: 'Remote' },
    durationLabel: { type: String, required: true },
    period: { type: String, required: true },
    order: { type: Number, default: 0 },
    summary: { type: String, required: true },
    highlights: [{ type: String }],
    culminatingProject: { type: String },
    supervisor: { type: String },
    technologies: [{ type: String }],
    documents: [experienceDocSchema],
    notes: { type: String },
  },
  { timestamps: true }
);

export const Experience = mongoose.model('Experience', experienceSchema);

import mongoose from 'mongoose';

const certificationSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    issuer: { type: String, required: true },
    category: {
      type: String,
      enum: ['AI & Deep Learning', 'Cloud & Copilot', 'Hackathon', 'Workshop'],
      default: 'AI & Deep Learning',
    },
    issuedDate: { type: String },
    credentialId: { type: String },
    verifyUrl: { type: String },
    summary: { type: String },
    skills: [{ type: String }],
    cloudinaryUrl: { type: String },
    previewUrl: { type: String },
    publicId: { type: String },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Certification = mongoose.model('Certification', certificationSchema);

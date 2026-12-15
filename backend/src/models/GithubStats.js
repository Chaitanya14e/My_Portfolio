import mongoose from 'mongoose';

const contributionDaySchema = new mongoose.Schema(
  {
    date: String,
    count: Number,
    color: String,
  },
  { _id: false }
);

const githubStatsSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    avatarUrl: String,
    profileUrl: String,
    bio: String,
    publicRepos: Number,
    followers: Number,
    following: Number,
    totalContributions: Number,
    currentStreak: Number,
    longestStreak: Number,
    topLanguages: [
      {
        name: String,
        count: Number,
        percentage: Number,
      },
    ],
    weeks: [
      {
        contributionDays: [contributionDaySchema],
      },
    ],
    syncedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const GithubStats = mongoose.model('GithubStats', githubStatsSchema);

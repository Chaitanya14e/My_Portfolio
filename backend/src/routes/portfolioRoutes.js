import express from 'express';
import { PortfolioProfile } from '../models/PortfolioProfile.js';
import { Experience } from '../models/Experience.js';
import { Project } from '../models/Project.js';
import { Certification } from '../models/Certification.js';
import { GithubStats } from '../models/GithubStats.js';
import { getCached, setCached, invalidateCache } from '../services/cacheService.js';
import { fetchAndEnrichGithubProjects, fetchGithubStatsAndCalendar } from '../services/githubService.js';
import { env } from '../config/env.js';

const router = express.Router();

// Single aggregated fast bootstrap endpoint for initial page load
router.get('/bootstrap', async (req, res, next) => {
  try {
    const cached = getCached('portfolio:bootstrap');
    if (cached) {
      return res.json(cached);
    }

    const [profile, experiences, projects, certifications, githubStats] = await Promise.all([
      PortfolioProfile.findOne({ slug: 'main' }).lean(),
      Experience.find().sort({ order: 1 }).lean(),
      Project.find().sort({ displayOrder: 1 }).lean(),
      Certification.find().sort({ order: 1 }).lean(),
      GithubStats.findOne({ username: env.githubUsername }).lean(),
    ]);

    const payload = {
      profile,
      experiences,
      projects,
      certifications,
      githubStats,
    };

    setCached('portfolio:bootstrap', payload, 5 * 60 * 1000);
    res.json(payload);
  } catch (err) {
    next(err);
  }
});

router.get('/projects', async (req, res, next) => {
  try {
    const category = req.query.category;
    const filter = category && category !== 'All' ? { category } : {};
    const projects = await Project.find(filter).sort({ displayOrder: 1 }).lean();
    res.json({ projects });
  } catch (err) {
    next(err);
  }
});

router.get('/github', async (req, res, next) => {
  try {
    const cached = getCached('portfolio:github');
    if (cached) return res.json(cached);

    const stats = await GithubStats.findOne({ username: env.githubUsername }).lean();
    if (stats) {
      setCached('portfolio:github', stats, 10 * 60 * 1000);
      return res.json(stats);
    }

    const fresh = await fetchGithubStatsAndCalendar();
    await GithubStats.findOneAndUpdate({ username: env.githubUsername }, fresh, { upsert: true, new: true });
    setCached('portfolio:github', fresh, 10 * 60 * 1000);
    res.json(fresh);
  } catch (err) {
    next(err);
  }
});

router.post('/sync-github', async (req, res, next) => {
  try {
    const [projects, ghStats] = await Promise.all([
      fetchAndEnrichGithubProjects(),
      fetchGithubStatsAndCalendar(),
    ]);

    const syncedNames = projects.map((p) => p.repoName);
    await Project.deleteMany({ repoName: { $nin: syncedNames } });
    for (const proj of projects) {
      await Project.findOneAndUpdate({ repoName: proj.repoName }, proj, { upsert: true, new: true });
    }
    await GithubStats.findOneAndUpdate({ username: env.githubUsername }, ghStats, { upsert: true, new: true });

    invalidateCache('portfolio:');
    res.json({ syncedProjects: projects.length, totalContributions: ghStats.totalContributions });
  } catch (err) {
    next(err);
  }
});

export default router;

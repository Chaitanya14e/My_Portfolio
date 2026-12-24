import express from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { runPortfolioChatbot, streamPortfolioChatbot } from '../services/chatbotAgent.js';

const router = express.Router();

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many chat requests. Please wait a moment before asking again.' },
});

const chatRequestSchema = z.object({
  message: z.string().trim().min(1, 'Message cannot be empty').max(2000, 'Message is too long'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(10000),
      })
    )
    .max(8)
    .optional()
    .default([]),
});

router.post('/', chatLimiter, async (req, res, next) => {
  try {
    const parsed = chatRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid chat input' });
    }

    const result = await runPortfolioChatbot(parsed.data.message, parsed.data.history);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

router.post('/stream', chatLimiter, async (req, res) => {
  const parsed = chatRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid chat input' });
  }

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  let closed = false;
  req.on('close', () => {
    closed = true;
  });

  const sendEvent = (payload) => {
    if (closed) return;
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
  };

  try {
    await streamPortfolioChatbot(parsed.data.message, parsed.data.history, sendEvent);
  } catch (err) {
    sendEvent({ type: 'error', error: err.message || 'Streaming failed' });
  } finally {
    if (!closed) res.end();
  }
});

export default router;

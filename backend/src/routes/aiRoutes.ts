import { Router } from 'express';
import { AIService } from '../services/aiService';
import { db } from '../db/database';

const router = Router();

// POST /api/ai/parse-query
router.post('/parse-query', async (req, res) => {
  try {
    const { query } = req.body;
    if (!query || typeof query !== 'string') {
      return res.status(400).json({ error: 'Query string is required' });
    }

    const locations = db.getLocations();
    const result = await AIService.parseNavigationQuery(query, locations);

    // Log query analytics
    db.logAnalytics(query, result.travelMode, result.destination);

    return res.json(result);
  } catch (err: any) {
    console.error('Error in parse-query:', err);
    return res.status(500).json({ error: 'Failed to process natural language query' });
  }
});

// POST /api/ai/chat
router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message string is required' });
    }

    const locations = db.getLocations();
    const answer = await AIService.answerCampusQuestion(message, { locations });

    return res.json({ response: answer });
  } catch (err: any) {
    console.error('Error in ai/chat:', err);
    return res.status(500).json({ error: 'Failed to get response from AI assistant' });
  }
});

export default router;

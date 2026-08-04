import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  app.use(express.json());
  const PORT = 3000;

  // API endpoints
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  app.post('/api/ai-coach', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        return res.status(400).json({
          error: 'GEMINI_API_KEY environment variable is missing. Please set your key in the AI Studio secrets menu.',
        });
      }

      const { mapName, side, strategyTitle, steps, agentComposition, userQuestion } = req.body;

      const ai = new GoogleGenAI({ apiKey });

      const prompt = `You are an elite Radiant Valorant Head Coach (inspired by Boaster, Chet, and Potter).
Analyze this Valorant strategy and answer the user's question with precise tactical advice.

Context:
- Map: ${mapName || 'Ascent'}
- Side: ${side || 'Attacker'}
- Strategy Title: ${strategyTitle || 'Custom Tactic'}
- Agents Selected: ${Array.isArray(agentComposition) ? agentComposition.join(', ') : 'Jett, Sova, Omen, Killjoy, Viper'}
- Steps Detail: ${JSON.stringify(steps || [])}
- User Question: ${userQuestion || 'Analyze this strategy for weaknesses, flank gaps, and recommended utility combos.'}

Please respond with clear structured markdown including:
### 🛡️ Tactical Summary & Strengths
### ⚠️ Vulnerabilities & Flank Risks
### 💡 Utility Synergy & Timing Enhancements
### 🎯 Radiant Pro Tip
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const text = response.text || 'No tactical evaluation generated.';
      res.json({ advice: text });
    } catch (err: any) {
      console.error('Error calling Gemini API:', err);
      res.status(500).json({ error: err?.message || 'Server error generating AI tactical coach response' });
    }
  });

  // Serve app via Vite or static dist
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ValoTactics server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

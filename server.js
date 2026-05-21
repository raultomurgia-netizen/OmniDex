import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';

const app = express();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
app.use(cors());
app.use(express.json({ limit: '15mb' }));

app.post('/api/scan', async (req, res) => {
  try {
    const { mode, imageBase64, mimeType = 'image/jpeg' } = req.body;
    if (!imageBase64) return res.status(400).json({ error: 'imageBase64 missing' });
    const prompt = mode === 'pokemon'
      ? 'Identify whether this image contains a Pokémon character, card, toy, drawing, or related collectible. Return strict JSON: title, category, description, confidence. If uncertain, say so clearly.'
      : 'Identify and describe the main visible object, animal, plant, food, tool, or scene. Return strict JSON: title, category, description, confidence. If uncertain, say so clearly.';

    const response = await openai.responses.create({
      model: 'gpt-5.5',
      input: [{ role: 'user', content: [
        { type: 'input_text', text: prompt },
        { type: 'input_image', image_url: `data:${mimeType};base64,${imageBase64}` }
      ] }],
      text: { format: { type: 'json_object' } }
    });

    const text = response.output_text || '{}';
    res.json(JSON.parse(text));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'scan_failed' });
  }
});

app.listen(process.env.PORT || 3000, () => console.log('CreatureDex backend running'));

import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post('/api/generate-replies', async (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    const prompt = `
以下のメッセージに対して、3つの返信案を作成してください。
1. 丁寧
2. カジュアル
3. 断り風

メッセージ: "${message}"

返信案:
1.
2.
3.
`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'あなたは返信案を提案するアシスタントです。' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
    });

    const text = response.choices[0].message.content.trim();
    const replies = text.split(/\d\./).map(s => s.trim()).filter(Boolean);

    res.json({ replies });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to generate replies' });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

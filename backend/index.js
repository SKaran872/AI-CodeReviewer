const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');
const systemInstruction = require('./prompt');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post('/api/analyze', async (req, res) => {
    try {
        const { code } = req.body;
        
        if (!code) {
            return res.status(400).json({ error: 'Code is required' });
        }

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-lite',
            contents: code,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: 'application/json',
                temperature: 0.2
            }
        });
        
        const result = response.text;
        res.json(JSON.parse(result));

    } catch (error) {
        console.error("Error analyzing code:", error);
        res.status(500).json({ error: error.message || 'Failed to analyze code due to API error' });
    }
});

app.listen(port, () => {
    console.log(`Backend server listening on port ${port}`);
});

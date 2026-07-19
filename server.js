// Dit is de BACKEND SERVER - waar alles gebeurt
// Je kunt dit zien als de "motor" van je applicatie

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initializeDatabase, addThought, getAllThoughts, addAgentResponse, getAgentResponses } = require('./database');
const { brainstormAgent } = require('./brainstormAgent');

// Maak de Express app (dit is de server)
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware - dit zorgt dat data goed wordt verwerkt
app.use(cors());
app.use(express.json());

// Initialiseer de database
initializeDatabase();

// ============================================
// API ENDPOINTS - Dit zijn de "deuren" naar je app
// ============================================

// DEUR 1: Voeg een gedachte toe
// POST /api/thought - Zend hier je gedachte naar toe
app.post('/api/thought', async (req, res) => {
  try {
    const { content, category } = req.body;

    if (!content) {
      return res.status(400).json({ error: 'Gedachte is verplicht' });
    }

    // Voeg gedachte toe aan database
    const thoughtId = await addThought(content, category || 'general');

    // Roep automatisch de Brainstorm Agent aan
    const agentResponse = await brainstormAgent(content);

    // Sla het agent antwoord op
    await addAgentResponse(thoughtId, 'BrainstormAgent', agentResponse);

    // Stuur de response terug
    res.json({
      success: true,
      thoughtId,
      agentResponse
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// DEUR 2: Haal alle gedachtes op
// GET /api/thoughts - Krijg al je gedachtes
app.get('/api/thoughts', async (req, res) => {
  try {
    const thoughts = await getAllThoughts();
    res.json(thoughts);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// DEUR 3: Haal details van 1 gedachte op (inclusief agent responses)
// GET /api/thought/:id - Krijg 1 gedachte + de agent antwoorden
app.get('/api/thought/:id', async (req, res) => {
  try {
    const thoughtId = req.params.id;
    const responses = await getAgentResponses(thoughtId);
    res.json(responses);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// DEUR 4: Health check - is de server aan?
// GET /health - Check of alles werkt
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running! ✅' });
});

// Start de server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║        🧠 mibrayn server started       ║
║      Running on: http://localhost:${PORT}    ║
║                                        ║
║   API endpoints:                       ║
║   POST   /api/thought                  ║
║   GET    /api/thoughts                 ║
║   GET    /api/thought/:id              ║
║   GET    /health                       ║
╚════════════════════════════════════════╝
  `);
});

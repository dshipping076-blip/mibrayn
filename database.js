// Dit bestand maakt en beheert onze database (waar we alles opslaan)
// SQLite is een simpel systeem om data op te slaan in een bestand

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Maak de database aan (of open als het al bestaat)
const db = new sqlite3.Database(path.join(__dirname, 'mibrayn.db'), (err) => {
  if (err) {
    console.error('Database error:', err);
  } else {
    console.log('✅ Database connected');
  }
});

// Functie: Maak de tabellen aan (als ze nog niet bestaan)
// Een "tabel" is zoals een spreadsheet met rijen en kolommen
const initializeDatabase = () => {
  // Tabel 1: "thoughts" - waar we jouw gedachtes opslaan
  db.run(`
    CREATE TABLE IF NOT EXISTS thoughts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      content TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      category TEXT
    )
  `);

  // Tabel 2: "agent_responses" - waar de AI agent zijn antwoorden opslaat
  db.run(`
    CREATE TABLE IF NOT EXISTS agent_responses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      thought_id INTEGER,
      agent_name TEXT,
      response TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(thought_id) REFERENCES thoughts(id)
    )
  `);

  console.log('✅ Database tables initialized');
};

// Functie: Voeg een gedachte toe
const addThought = (content, category = 'general') => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO thoughts (content, category) VALUES (?, ?)',
      [content, category],
      function(err) {
        if (err) reject(err);
        else resolve(this.lastID);
      }
    );
  });
};

// Functie: Haal alle gedachtes op
const getAllThoughts = () => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM thoughts ORDER BY created_at DESC', (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

// Functie: Voeg agent respons toe
const addAgentResponse = (thoughtId, agentName, response) => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO agent_responses (thought_id, agent_name, response) VALUES (?, ?, ?)',
      [thoughtId, agentName, response],
      function(err) {
        if (err) reject(err);
        else resolve(this.lastID);
      }
    );
  });
};

// Functie: Haal agent responses op voor een gedachte
const getAgentResponses = (thoughtId) => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT * FROM agent_responses WHERE thought_id = ? ORDER BY created_at DESC',
      [thoughtId],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
};

module.exports = {
  db,
  initializeDatabase,
  addThought,
  getAllThoughts,
  addAgentResponse,
  getAgentResponses
};

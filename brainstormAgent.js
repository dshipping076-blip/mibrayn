// Dit is onze eerste AGENT - de Brainstorm Agent
// Een agent is eigenlijk een AI die een specifieke taak doet
// Deze agent neemt je gedachte en maakt er meer ideeën van

const Anthropic = require('@anthropic-ai/sdk');

// Maak verbinding met Claude AI
const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// De Brainstorm Agent functie
const brainstormAgent = async (thought) => {
  try {
    // Stuur een bericht naar Claude met een specifieke instructie
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      system: `Je bent de Brainstorm Agent van mibrayn.
Je taak is om gedachtes uit te breiden en meer ideeën eraf te genereren.
- Geef 3-5 aanvullende ideeën
- Maak het duidelijk en kort
- Nummer de ideeën`,
      messages: [
        {
          role: 'user',
          content: `Gedachte: "${thought}"\n\nGeef aanvullende ideeën hierover.`
        }
      ],
    });

    // Haal het antwoord uit het bericht
    return message.content[0].text;
  } catch (error) {
    console.error('Brainstorm Agent error:', error);
    throw error;
  }
};

module.exports = {
  brainstormAgent
};

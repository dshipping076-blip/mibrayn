# 🧠 mibrayn - Setup Guide

## Wat is dit project?

**mibrayn** is je persoonlijke AI-brein! Je kunt:
- ✅ Gedachtes opslaan
- ✅ AI agents die automatisch op je gedachtes reageren
- ✅ Alles wordt opgeslagen en toegankelijk

---

## Voorbereiding (Eenmalig)

### Stap 1: Node.js installeren
1. Ga naar https://nodejs.org/
2. Download de **LTS** versie
3. Installeer het (gewoon "Next, Next, Finish" klikken)
4. Check: Open Terminal/Cmd en typ: `node --version`

### Stap 2: Claude API Key krijgen
1. Ga naar https://console.anthropic.com/
2. Maak een gratis account aan
3. Ga naar "API Keys"
4. Klik "Create key"
5. Kopieer je key (heel belangrijk!)

### Stap 3: .env bestand maken
1. In de `mibrayn` map maak je een bestand `.env` (zonder .example)
2. Plak dit erin:
```
ANTHROPIC_API_KEY=jouw_api_key_hier
PORT=3001
```
3. Vervang `jouw_api_key_hier` met je echte key

---

## Server starten

### Stap 1: Terminal openen
- **Windows:** Win + R, typ `cmd`, Enter
- **Mac:** Command + Space, typ `terminal`, Enter

### Stap 2: Naar je project gaan
```bash
cd jouw_pad_naar_mibrayn
```

### Stap 3: Dependencies installeren (Eenmalig)
```bash
npm install
```

### Stap 4: Server starten
```bash
npm run dev
```

Je ziet nu:
```
╔════════════════════════════════════════╗
║        🧠 mibrayn server started       ║
║      Running on: http://localhost:3001 ║
```

✅ **Server loopt!**

---

## Server testen

Open een nieuw terminal/cmd venster en voer dit in:

### Test 1: Health check
```bash
curl http://localhost:3001/health
```

### Test 2: Voeg gedachte toe
```bash
curl -X POST http://localhost:3001/api/thought \
  -H "Content-Type: application/json" \
  -d '{"content":"Ik wil een productiviteits app bouwen","category":"business"}'
```

### Test 3: Haal alle gedachtes op
```bash
curl http://localhost:3001/api/thoughts
```

---

## 📝 Hoe het werkt (Simpel)

1. **Jij voert een gedachte in** → Server ontvangt het
2. **Server slaat het op** → In de database (mibrayn.db)
3. **Brainstorm Agent wordt actief** → Claude AI analyseert je gedachte
4. **Agent geeft ideeën** → Die worden ook opgeslagen
5. **Jij ziet alles terug** → Alle gedachtes + agent responses

---

## Wat is er in elke file?

| File | Wat doet het? |
|------|---|
| `server.js` | De "motor" - verwerkt verzoeken |
| `database.js` | Beheert waar alles wordt opgeslagen |
| `brainstormAgent.js` | De AI agent die je helpt |
| `package.json` | Lijst met benodigde software |
| `.env` | Je geheime keys (NIET delen!) |
| `mibrayn.db` | Je database (wordt automatisch gemaakt) |

---

## Volgende stappen

1. ✅ Test de API met bovenstaande commando's
2. ✅ Voeg meer agents toe (Analytics Agent, Summary Agent, etc.)
3. ✅ Bouw een web interface (Frontend)
4. ✅ Zet het online (Vercel, Railway, etc.)

---

## Problemen?

**"Command not found: node"** → Node.js niet goed geïnstalleerd
**"Cannot find module"** → Voer uit: `npm install`
**"API key error"** → Check je .env bestand

Vragen? Gewoon vragen! 🚀

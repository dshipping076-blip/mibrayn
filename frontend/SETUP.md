# 🎨 JARVIS Frontend Setup

Dit is de website van mibrayn! Een JARVIS-achtige AI interface.

---

## 🚀 Snel starten

### Voorbereiding (Backend moet aan staan!)

Zorg dat je backend server draait:
```bash
# In een terminal in de `mibrayn` root folder:
npm run dev
# Moet je zien: "🧠 mibrayn server started"
```

### Frontend installeren & starten

```bash
# In je mibrayn folder:
cd frontend

# Installeer alles
npm install

# Maak .env bestand (kopieer van .env.example)
cp .env.example .env

# Start de frontend
npm run dev
```

Je ziet nu:
```
> Local:        http://localhost:3000
```

---

## 🌐 Open de website

Ga naar: **http://localhost:3000**

Je ziet JARVIS! 🤖

---

## 🎯 Wat kan je doen?

1. **Typ je gedachte** in het input veld
2. **Druk Enter** of klik SEND
3. **JARVIS analyzeert** je gedachte
4. **Krijgt antwoord** met 3-5 extra ideeën
5. **Alles wordt opgeslagen** in je database

---

## 📱 Features

- ✅ **Minimalistisch** – Geen afleidingen
- ✅ **Dark mode** – Zoals JARVIS uit Iron Man
- ✅ **Real-time** – Direct feedback
- ✅ **Responsive** – Werkt op mobile & desktop
- ✅ **Makkelijk navigeren** – Sidebar menu

---

## 🔧 Mappen structuur

```
frontend/
├── pages/
│   ├── _app.js           # App wrapper
│   └── index.js          # De main chat pagina
├── components/
│   ├── ChatMessage.js    # Berichten (user & agent)
│   ├── InputBox.js       # Input veld
│   └── Sidebar.js        # Menu aan de zijkant
├── styles/
│   └── globals.css       # JARVIS styling
├── package.json          # Dependencies
└── next.config.js        # Next.js setup
```

---

## 🎨 JARVIS Thema

- **Achtergrond:** Donker (`#050811`)
- **Accent:** Cyaan blauw (`#00d4ff`)
- **Font:** Monospace (tech look)
- **Vibe:** Futuristisch & sleek

---

## 🔗 Verbinding met Backend

De frontend communiceert met backend op **http://localhost:3001**

### API calls:
- `POST /api/thought` – Voeg gedachte toe
- `GET /api/thoughts` – Haal alle gedachtes op
- `GET /api/thought/:id` – Details van 1 gedachte

---

## ⚠️ Problemen?

**"Cannot find module"**
```bash
npm install
```

**"Connection refused"**
→ Backend server niet aan! Start deze eerst.

**"API not responding"**
→ Check je `.env` bestand - API_URL moet correct zijn

---

## 🚀 Volgende stappen

- [ ] Pagina om alle je gedachtes te zien
- [ ] Agent management (turn agents on/off)
- [ ] Themes switcher (light/dark)
- [ ] Export je gedachtes

---

Made with 🧠 & React ✨

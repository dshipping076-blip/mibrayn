# 🧠 mibrayn

**Your personal AI-powered second brain with autonomous agents**

A system where you can:
- 💭 Capture all your thoughts in one place
- 🤖 Have AI agents automatically analyze and expand on them
- 💾 Build your knowledge base over time
- 🚀 Scale to multiple agents handling different tasks

---

## 🎯 What mibrayn Does

```
You → Add a thought → Server → Database (stores it)
                          ↓
                   Brainstorm Agent (AI)
                          ↓
                   Generates ideas → Stored
                          ↓
                   You see expanded version
```

---

## 🚀 Quick Start

See **[SETUP.md](./SETUP.md)** for detailed instructions.

**TL;DR:**
```bash
npm install
# Create .env with your ANTHROPIC_API_KEY
npm run dev
# Visit http://localhost:3001/health
```

---

## 📚 Architecture

### Backend (Node.js + Express)
- **server.js** - API server with endpoints
- **database.js** - SQLite database management
- **brainstormAgent.js** - First AI agent template

### Database
- `thoughts` - Your ideas/thoughts
- `agent_responses` - AI agent outputs

### API Endpoints

| Method | Endpoint | What it does |
|--------|----------|---|
| POST | `/api/thought` | Add a new thought (triggers agents) |
| GET | `/api/thoughts` | Get all your thoughts |
| GET | `/api/thought/:id` | Get responses for a thought |
| GET | `/health` | Check if server is running |

---

## 🤖 The Brainstorm Agent

Your first agent automatically:
- Analyzes your thought
- Generates 3-5 additional ideas
- Stores responses in database

**Example:**
```
Input: "I want to build a productivity app"

Output:
1. Create a mobile version for on-the-go access
2. Add voice note capability for quick captures
3. Integrate calendar to schedule tasks
4. Build AI summaries of daily thoughts
5. Add collaboration features for team projects
```

---

## 🛣️ Roadmap

- [ ] Web interface (React/Next.js frontend)
- [ ] More agents (Analytics, Summary, Task Planner, etc.)
- [ ] Agent scheduling (24/7 background workers)
- [ ] Business plan agent (autonomous project planning)
- [ ] Real-time updates with WebSockets
- [ ] Cloud deployment
- [ ] Import/Export functionality

---

## 🔧 Tech Stack

- **Backend:** Node.js, Express
- **Database:** SQLite3
- **AI:** Anthropic Claude API
- **Environment:** dotenv

---

## 📖 Learning Resources

- [Express.js Basics](https://expressjs.com/)
- [Claude API Docs](https://docs.anthropic.com/)
- [SQLite Guide](https://www.sqlite.org/appfileformat.html)

---

## 📝 License

MIT

---

**Made with 🧠 by you**

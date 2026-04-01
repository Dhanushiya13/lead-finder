# 🚀 LinkedIn Lead Engine

Generate clean, structured LinkedIn leads in seconds — powered by automation, SERP scraping, and AI extraction.

---

## ✨ What This Does

This system takes simple inputs:

* Company name
* Role
* Location

And outputs:

* ✅ 10 relevant LinkedIn profiles
* ✅ Clean structured data
* ✅ Downloadable CSV

---

## ⚙️ How It Works

Pipeline:

```text
Frontend (Lovable UI)
→ Webhook (n8n)
→ Google Search Query
→ SERP API
→ LLM Extraction (Groq/OpenAI)
→ Data Parsing (Code Node)
→ Convert to CSV
→ Download Response
```

---

## 🧠 Core Innovation

Traditional scraping:

* brittle ❌
* messy ❌
* regex-heavy ❌

This system:

* uses LLM for structured extraction ✅
* handles noisy Google results ✅
* produces clean datasets automatically ✅

---

## 📦 Features

* 🔍 Smart LinkedIn search via Google SERP
* 🤖 AI-powered data extraction
* 📄 Automatic CSV generation
* ⚡ Real-time lead generation
* 🌐 Simple frontend interface

---

## 🛠️ Tech Stack

* **Frontend:** Lovable (no-code UI builder)
* **Automation:** n8n
* **Search API:** SERP API
* **LLM:** Groq / OpenAI
* **Deployment:** GitHub + Webhook

---

## 🚀 Setup Instructions

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/linkedin-lead-engine.git
cd linkedin-lead-engine
```

---

### 2. Setup n8n Workflow

* Import workflow JSON
* Configure:

  * SERP API key
  * LLM API key (Groq/OpenAI)
* Activate workflow

---

### 3. Configure Webhook

Replace in frontend:

```js
const WEBHOOK_URL = "YOUR_PRODUCTION_WEBHOOK_URL";
```

---

### 4. Run the app

* Open frontend
* Enter:

  * Company
  * Role
  * Location
* Click **Generate Leads**
* CSV downloads automatically

---

## 📁 Output Format

```csv
Name, Title, Company, Location, LinkedIn
John Doe, Data Scientist, Google, Bangalore, https://linkedin.com/in/...
```

---

## ⚠️ Limitations

* Depends on Google search results quality
* Some fields may return `"N/A"` if unavailable
* LinkedIn scraping is indirect (via SERP)

---

## 🔮 Future Improvements

* Direct LinkedIn enrichment APIs
* Email extraction layer
* Lead scoring system
* CRM integration
* Multi-page scraping

---

## 👩‍💻 Author

**Dhanushiya**
AI & Data Science | Automation Builder

---

## 💡 Vision

Reimagine lead generation:

> From manual searching → to intelligent pipelines

---

## ⭐ Support

If this project helped you:

* Star the repo ⭐
* Share with others 🚀

---


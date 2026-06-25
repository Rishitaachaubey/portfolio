# 🌸 Rishita Chaubey — Portfolio

A full-stack professional portfolio built with **Next.js**, **Node.js**, and **PostgreSQL**.  
Pink + white design system, fully responsive, with a working contact form that saves to the database.

---

## 📁 Project Structure

```
portfolio/
├── frontend/          # Next.js app (UI)
│   ├── pages/
│   │   └── index.tsx  # Main portfolio page (all sections)
│   ├── styles/
│   │   └── globals.css
│   └── .env.local.example
│
├── backend/           # Node.js + Express API
│   ├── server.js      # API server with contact form endpoint
│   ├── schema.sql     # PostgreSQL schema
│   └── .env.example
│
└── README.md
```

---

## 🚀 Setup & Run

### 1. PostgreSQL Database

```bash
# Create the database
psql -U postgres -c "CREATE DATABASE portfolio_db;"

# Run the schema
psql -U postgres -d portfolio_db -f backend/schema.sql
```

### 2. Backend (Node.js API)

```bash
cd backend

# Copy and fill in environment variables
cp .env.example .env
# Edit .env: set DATABASE_URL, PORT, etc.

# Install dependencies
npm install

# Start the server
node server.js
# → Running on http://localhost:5000
```

### 3. Frontend (Next.js)

```bash
cd frontend

# Copy and fill in environment variables
cp .env.local.example .env.local
# Set NEXT_PUBLIC_API_URL=http://localhost:5000

# Install dependencies
npm install

# Start development server
npm run dev
# → Open http://localhost:3000
```

---

## 🌐 API Endpoints

| Method | Endpoint        | Description              |
|--------|-----------------|--------------------------|
| POST   | /api/contact    | Save contact form to DB  |
| GET    | /api/messages   | View all messages        |
| GET    | /api/health     | Health check             |

### Contact form payload
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Hiring Rishita",
  "message": "I'd love to connect!"
}
```

---

## 🎨 Design System

| Token        | Value     | Usage                   |
|--------------|-----------|-------------------------|
| Rose         | `#C2185B` | Primary CTA, accents    |
| Rose Deep    | `#880E4F` | Hover states            |
| Rose Light   | `#F06292` | Gradients               |
| Blush        | `#FCE4EC` | Backgrounds, tags       |
| Blush Mid    | `#F8BBD9` | Borders                 |
| White        | `#FFFFFF` | Cards                   |
| Off White    | `#FAFAFA` | Page background         |
| Charcoal     | `#1A1A2E` | Headings, footer        |
| Gray Dark    | `#4A4A5A` | Body text               |

**Fonts:** Playfair Display (headings) + Inter (body)

---

## 🚀 Production Deployment

### Frontend → Vercel
```bash
cd frontend
npx vercel --prod
```
Set env var: `NEXT_PUBLIC_API_URL=https://your-backend-url.com`

### Backend → Railway / Render / any VPS
```bash
# Set environment variables in your platform:
DATABASE_URL=postgresql://...
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://your-vercel-url.vercel.app
```

---

## 📞 Contact

Built for **Rishita Chaubey**  
📧 rishitachaubey591@gmail.com  
📱 +91 8604574882  
💼 [linkedin.com/in/rishitachaubey](https://linkedin.com/in/rishitachaubey)

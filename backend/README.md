# Tariflow

**AI-powered HS Code classification and trade compliance system**

Tariflow simplifies global trade by intelligently classifying goods, estimating tariffs, and improving customs compliance using AI and blockchain verification.

---

## Quick Overview

- **AI Classification**: Automatically classify products to HS codes
- **Tariff Estimation**: Calculate duties by country
- **Full Audit Trail**: Complete history and blockchain verification
- **Modern API**: RESTful endpoints ready to integrate
- **Beautiful UI**: Next.js + React with Tailwind CSS

---

## Quick Start

### Prerequisites
- Node.js 18+
- npm 9+

### Setup

```bash
# Frontend
cd frontend
npm install
npm run dev

# Backend (new terminal)
cd backend
npm install
npm run dev
```

Visit:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

---

## API Endpoints

### Classify Product
```bash
POST /api/classify
{
  "description": "Bluetooth wireless headphones"
}
```

Response:
```json
{
  "hs_code": "8517.62",
  "confidence": 0.89,
  "reasoning": "Wireless communication devices",
  "estimated_duty": "5-10%"
}
```

### Get History
```bash
GET /api/history
```

---

## Project Structure

```
tariflow/
├── frontend/          # Next.js + React UI
├── backend/           # Express.js API
├── contract/          # Soroban smart contract
└── README.md
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, React 18, Tailwind CSS |
| Backend | Express.js, TypeScript, Node.js |
| Contract | Rust, Soroban |
| Database | PostgreSQL (ready) |

---

## Installation Steps

1. Clone repository
2. Install frontend dependencies: `cd frontend && npm install`
3. Install backend dependencies: `cd backend && npm install`
4. Copy `.env.example` to `.env`
5. Run `npm run dev` from root

---

## Environment Variables

```
BACKEND_PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://user:pass@localhost:5432/tariflow
OPENAI_API_KEY=your_key_here
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

## Building for Production

```bash
npm run build
npm start
```

---

## License

MIT

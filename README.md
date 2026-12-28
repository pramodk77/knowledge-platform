# Knowledge Platform

### Learn. Explore. Understand.

Knowledge Platform is a full-stack educational knowledge platform designed to organize information into categories, topics, subtopics and detailed articles.

The goal is to make learning easier by bringing structured educational content, clear explanations, images, diagrams and videos together in one place.

The platform is being developed with a scalable architecture, with future plans for intelligent search and an AI-powered learning assistant.

---

## Project Vision

The idea behind this project is simple: make knowledge easier to discover, understand and explore.

Instead of searching across multiple websites for information, users will eventually be able to explore connected learning materials through a structured knowledge system.

### Core Content Structure

Category → Topic → Subtopic → Article

Example:

Technology → Artificial Intelligence → Machine Learning → Supervised Learning

---

## Features

### Currently Under Development

- Responsive educational homepage
- Category-based content organization
- Popular topics section
- Featured educational articles
- Reusable UI components
- Modern, clean interface
- Initial frontend architecture

### Planned Features

- Topic and subtopic navigation
- Detailed article pages
- Rich-text educational content
- Image and video integration
- Search functionality
- Related articles
- SEO-friendly URLs
- User authentication
- Admin dashboard and content management system
- Draft and publishing workflow

### Future AI Capabilities

- AI-powered knowledge assistant
- Retrieval-Augmented Generation (RAG)
- Semantic search
- AI-generated summaries
- Personalized learning recommendations
- AI-generated quizzes and MCQs

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js |
| UI Library | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Migrations | Alembic |
| Image Storage | Cloudinary |
| Containerization | Docker |
| Future AI | LLMs, Embeddings, RAG |
| Future Vector Search | pgvector |

The frontend is being developed first. Backend and database integration will follow in later development phases.

---

## Project Architecture

The planned architecture follows a modular full-stack approach.

```text
                USER
                  |
                  v
            NEXT.JS FRONTEND
                  |
                  v
             FASTAPI API
                  |
                  v
             POSTGRESQL
                  |
          -----------------
          |               |
       CONTENT          MEDIA
       STORAGE         STORAGE
                          |
                      CLOUDINARY
```

Future AI architecture:

```text
       USER QUESTION
             |
             v
       EMBEDDING MODEL
             |
             v
      VECTOR SEARCH
         (pgvector)
             |
             v
     RELEVANT ARTICLES
             |
             v
           LLM
             |
             v
    GROUNDED AI RESPONSE
```

---

## Repository Structure

```text
knowledge-platform/
│
├── docs/
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── .env.example
├── .gitignore
│
├── Architecture.md
├── Design.md
├── PRD.md
├── Phases.md
├── Rules.md
├── structure.txt
│
└── README.md
```

The backend and database directories will be introduced as development progresses.

---

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

### 1. Clone the repository

```bash
git clone https://github.com/pramodk77/knowledge-platform.git
```

### 2. Navigate to the project

```bash
cd knowledge-platform
```

### 3. Navigate to the frontend

```bash
cd frontend
```

### 4. Install dependencies

```bash
npm install
```

### 5. Start the development server

```bash
npm run dev
```

### 6. Open in your browser

Visit:

```text
http://localhost:3000
```

The development server will automatically reload when you make changes to the source code.

### Additional Commands

Build the production version:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

Run TypeScript checks:

```bash
npm run typecheck
```

---

## Development Roadmap

| Phase | Development | Status |
|---|---|---|
| 0 | Project foundation and documentation | Completed |
| 1 | Public frontend | In Progress |
| 2 | FastAPI backend foundation | Planned |
| 3 | Database and content APIs | Planned |
| 4 | Admin dashboard and CMS | Planned |
| 5 | Media management | Planned |
| 6 | Search and SEO | Planned |
| 7 | Testing and deployment | Planned |
| 8 | User accounts and engagement | Planned |
| 9 | AI assistant and RAG | Planned |
| 10 | Analytics and recommendations | Planned |

---

## Project Documentation

For more information about the development process:

- [Product Requirements Document](PRD.md)
- [System Architecture](Architecture.md)
- [Development Phases](Phases.md)
- [Design System](Design.md)
- [Development Rules](Rules.md)

---

## Development Principles

- Build one development phase at a time.
- Keep the architecture modular and maintainable.
- Prioritize functionality before adding complexity.
- Follow secure coding practices.
- Use reusable components.
- Keep frontend and backend responsibilities separate.
- Test important functionality before considering it complete.
- Document significant architectural changes.

---

## Current Project Status

**Development Stage:** Phase 1 — Public Frontend

The initial frontend foundation and homepage are in place. The project is still under active development, and backend integration, dynamic content management and AI capabilities are part of the future roadmap.

---

## Author

**Pramod Kumar**

Aspiring Data & ML Engineer | Developer

GitHub: [@pramodk77](https://github.com/pramodk77)

---

*Knowledge Platform — Built to make learning organized, accessible and intelligent.*

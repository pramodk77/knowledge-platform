# Knowledge Platform — Architecture

## 1. Architecture Style

Start as a modular monorepo with:
- Next.js frontend
- FastAPI backend
- PostgreSQL database
- Cloudinary for images
- YouTube for video embedding

Keep the architecture modular so AI/search services can be added later without rebuilding the core.

## 2. High-Level Flow

Browser
→ Next.js
→ FastAPI REST API
→ PostgreSQL

Media:
- Images → Cloudinary
- Videos → YouTube embeds

Future:
- Article content → embeddings → pgvector
- User question → semantic retrieval → LLM → grounded answer

## 3. Repository Structure

knowledge-platform/
├── frontend/
├── backend/
├── docs/
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md

## 4. Frontend

Technology:
- Next.js
- React
- TypeScript
- Tailwind CSS

Responsibilities:
- Public UI
- Routing
- SEO metadata
- Article rendering
- Search UI
- Admin UI

Planned routes:
- /
- /categories/[categorySlug]
- /topics/[topicSlug]
- /articles/[slug]
- /search
- /admin
- /admin/articles
- /admin/articles/new
- /admin/articles/[id]/edit

## 5. Backend

Technology:
- Python
- FastAPI
- SQLAlchemy
- Alembic
- Pydantic

Responsibilities:
- REST API
- Authentication
- Authorization
- CRUD operations
- Search
- Media integration
- Validation
- Business logic

## 6. Database

PostgreSQL.

Core tables:
- users
- categories
- topics
- articles
- media
- tags
- article_tags

Relationships:

users 1 ─── N articles
categories 1 ─── N topics
topics 1 ─── N articles
articles 1 ─── N media
articles N ─── N tags

## 7. API Conventions

Base path:
`/api`

Examples:
- GET /api/categories
- GET /api/categories/{slug}
- GET /api/topics/{slug}
- GET /api/articles/{slug}
- POST /api/articles
- PUT /api/articles/{id}
- DELETE /api/articles/{id}
- GET /api/search?q=machine-learning

Use JSON responses and consistent error structures.

## 8. Security

- Passwords must be hashed.
- Secrets must never be committed.
- Admin routes require authentication.
- Validate request bodies.
- Validate uploaded media.
- Restrict privileged operations by role.
- Use environment variables for credentials.

## 9. Deployment Target

Initial:
- Frontend → Vercel
- Backend → Render/AWS/Azure
- PostgreSQL → managed PostgreSQL
- Images → Cloudinary

Production evolution can move backend/database to AWS/Azure when needed.

## 10. Future AI Architecture

Post-MVP:

Article
→ chunking
→ embeddings
→ pgvector

Question
→ embedding
→ retrieve relevant chunks
→ LLM
→ answer with article references

The AI layer must not replace the content management system.

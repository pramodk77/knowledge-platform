# Knowledge Platform — AI and Engineering Rules

## 1. General Rules

1. Build one phase at a time.
2. Do not implement future features before the current phase works.
3. Prefer simple, maintainable solutions over unnecessary complexity.
4. Do not introduce microservices for the MVP.
5. Keep frontend, backend and database responsibilities separate.

## 2. Technology Rules

### Frontend
- Use TypeScript.
- Use reusable React components.
- Keep page components focused on composition.
- Keep reusable UI in components/.
- Avoid duplicated styling.

### Backend
- Use FastAPI.
- Use Pydantic schemas for API validation.
- Use SQLAlchemy for database access.
- Use Alembic for schema migrations.
- Keep business logic in services when it grows beyond simple CRUD.

### Database
- Use PostgreSQL.
- Use foreign keys for relationships.
- Add indexes for frequently searched fields.
- Never manually edit production schema without a migration.

## 3. Content Rules

- Articles must have a title and slug.
- Published articles must have valid required metadata.
- Slugs must be unique.
- Draft content must not appear in public listings.
- Uploaded media must be validated.
- External video embeds should be stored as URLs/IDs rather than large video files.

## 4. Security Rules

- Never hard-code API keys, passwords or database credentials.
- Never commit .env files.
- Hash passwords; never store plaintext passwords.
- Validate and sanitize user-controlled content.
- Protect admin endpoints.
- Do not trust client-side authorization alone.

## 5. Error Handling

- API errors must return useful HTTP status codes.
- Do not expose stack traces or secrets to users.
- Log actionable server-side errors.
- Frontend should show friendly error states.
- Handle loading, empty and error states explicitly.

## 6. AI Rules

When AI features are introduced:

- AI must use approved project libraries/APIs.
- Do not invent project facts when context is unavailable.
- Prefer the platform's own articles as the source of truth for the AI tutor.
- Clearly separate generated answers from verified article content.
- Preserve citations/references for RAG answers where possible.
- Never allow AI-generated content to silently overwrite published content.
- AI-generated articles must require human review before publication.

## 7. Coding Rules

- Use meaningful names.
- Keep functions small.
- Avoid unnecessary abstraction.
- Add comments only where they explain non-obvious decisions.
- Test important backend logic.
- Run lint/type checks before committing.

## 8. Git Rules

Use small commits with clear messages.

Examples:
- feat: add category cards
- feat: add article route
- fix: handle missing article
- chore: configure docker
- docs: update architecture

## 9. Definition of Done

A feature is not done until:
- It works locally.
- It handles expected errors.
- It is responsive where applicable.
- It does not break existing features.
- Relevant tests/checks pass.
- Documentation is updated when architecture changes.

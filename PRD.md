# Knowledge Platform — Project Requirements Document

## 1. Product Vision

Build a modern knowledge platform where people can explore subjects through a hierarchy of categories, topics, subtopics and articles. Content can contain rich text, images, diagrams and videos.

The platform should eventually support search, bookmarks, quizzes, analytics and an AI assistant that answers questions using the platform's own knowledge base.

## 2. Target Users

### Primary
- Students
- Self-learners
- Curious readers
- People looking for clear explanations of technical and general subjects

### Secondary
- Editors/authors who publish educational content
- Administrators who manage the platform

## 3. Core User Journey

Home
→ Category
→ Topic
→ Article
→ Related articles / media / next topic

Example:

Technology → Artificial Intelligence → Machine Learning → Supervised Learning

## 4. MVP Features

### Public
- Responsive homepage
- Category browsing
- Topic/subtopic browsing
- Article pages
- Rich article content
- Images
- Embedded YouTube videos
- Related articles
- Search
- SEO-friendly URLs
- Mobile-friendly UI

### Admin
- Secure admin login
- Dashboard
- Create article
- Edit article
- Delete/archive article
- Save draft
- Publish article
- Create/edit categories
- Create/edit topics
- Upload/manage images

## 5. Content Model

Category
→ Topic
→ Article

An article can contain:
- Title
- Excerpt
- Rich text
- Cover image
- Inline images
- Embedded videos
- Tags
- Author
- Publication date
- Related articles

## 6. Future Features

- User accounts
- Bookmarks
- Likes
- Comments
- Advanced search
- Semantic search
- Quizzes and MCQs
- Reading progress
- Analytics
- AI summaries
- AI tutor
- RAG over the platform knowledge base
- Personalized recommendations

## 7. Non-Functional Requirements

- Fast page loads
- Responsive design
- Accessible UI
- SEO-friendly rendering
- Secure authentication
- Validated API input
- Database migrations
- Error handling and logging
- Automated tests
- Docker-ready deployment

## 8. MVP Success Criteria

The MVP is complete when an administrator can:

1. Log in.
2. Create a category.
3. Create a topic under that category.
4. Create an article under that topic.
5. Add rich text, images and a video.
6. Save the article as a draft.
7. Publish it.
8. See the article publicly at a clean URL.
9. Find it through search.

## 9. Out of Scope for MVP

- Native mobile app
- Custom video hosting
- AI chatbot
- Payments/subscriptions
- Complex social networking
- Microservices

These may be considered after the core platform is stable.

# Backend Practice Guide

## How This Works

Each week you pick ONE concept and add it to all 6 projects in order.
By the end you've practiced every skill 6 times across 6 different domains.

---

## The 11-Week Plan

| Week | Concept | What you'll add to each project |
|------|---------|--------------------------------|
| 1 | **Error Handling** | try-catch, 404s, 500s, centralized handler |
| 2 | **Validation** | required fields, type checks, 400 responses |
| 3 | **Authentication** | register/login, JWT, protected routes |
| 4 | **Relationships** | link sub-resource to parent, nested GET |
| 5 | **Pagination** | ?page & ?limit query params, total count |
| 6 | **Search & Filter** | query params to filter results |
| 7 | **Business Logic** | domain-specific computed endpoints |
| 8 | **Rate Limiting** | express-rate-limit, 429 responses |
| 9 | **Caching** | in-memory cache, invalidation on write |
| 10 | **Soft Delete** | deletedAt field, filter out in GETs |
| 11 | **Tests** | jest/vitest, one suite per project |

---

## How to Do Each Week

1. Open the project's ROADMAP.md to see the specific checklist
2. Implement it in `routes.js`
3. Tick off each checkbox in ROADMAP.md as you go
4. Move to the next project and repeat
5. After all 6 are done, move to the next week

---

## Progress Tracker

### Week 1: Error Handling
- [ ] 1 - Finance Tracker
- [ ] 2 - Recipe Manager
- [ ] 3 - Book Library
- [ ] 4 - Contact Manager
- [ ] 5 - Workout Log
- [ ] 6 - Movie Tracker

### Week 2: Validation
- [ ] 1 - Finance Tracker
- [ ] 2 - Recipe Manager
- [ ] 3 - Book Library
- [ ] 4 - Contact Manager
- [ ] 5 - Workout Log
- [ ] 6 - Movie Tracker

### Week 3: Authentication
- [ ] 1 - Finance Tracker
- [ ] 2 - Recipe Manager
- [ ] 3 - Book Library
- [ ] 4 - Contact Manager
- [ ] 5 - Workout Log
- [ ] 6 - Movie Tracker

### Week 4: Relationships
- [ ] 1 - Finance Tracker
- [ ] 2 - Recipe Manager
- [ ] 3 - Book Library
- [ ] 4 - Contact Manager
- [ ] 5 - Workout Log
- [ ] 6 - Movie Tracker

### Week 5: Pagination
- [ ] 1 - Finance Tracker
- [ ] 2 - Recipe Manager
- [ ] 3 - Book Library
- [ ] 4 - Contact Manager
- [ ] 5 - Workout Log
- [ ] 6 - Movie Tracker

### Week 6: Search & Filter
- [ ] 1 - Finance Tracker
- [ ] 2 - Recipe Manager
- [ ] 3 - Book Library
- [ ] 4 - Contact Manager
- [ ] 5 - Workout Log
- [ ] 6 - Movie Tracker

### Week 7: Business Logic
- [ ] 1 - Finance Tracker
- [ ] 2 - Recipe Manager
- [ ] 3 - Book Library
- [ ] 4 - Contact Manager
- [ ] 5 - Workout Log
- [ ] 6 - Movie Tracker

### Week 8: Rate Limiting
- [ ] 1 - Finance Tracker
- [ ] 2 - Recipe Manager
- [ ] 3 - Book Library
- [ ] 4 - Contact Manager
- [ ] 5 - Workout Log
- [ ] 6 - Movie Tracker

### Week 9: Caching
- [ ] 1 - Finance Tracker
- [ ] 2 - Recipe Manager
- [ ] 3 - Book Library
- [ ] 4 - Contact Manager
- [ ] 5 - Workout Log
- [ ] 6 - Movie Tracker

### Week 10: Soft Delete
- [ ] 1 - Finance Tracker
- [ ] 2 - Recipe Manager
- [ ] 3 - Book Library
- [ ] 4 - Contact Manager
- [ ] 5 - Workout Log
- [ ] 6 - Movie Tracker

### Week 11: Tests
- [ ] 1 - Finance Tracker
- [ ] 2 - Recipe Manager
- [ ] 3 - Book Library
- [ ] 4 - Contact Manager
- [ ] 5 - Workout Log
- [ ] 6 - Movie Tracker

---

## Quick Reference: Available Routes

```
Finance:  /api/finance/transactions   /api/finance/categories
Recipes:  /api/recipes/recipes        /api/recipes/ingredients
Books:    /api/books/books            /api/books/authors
Contacts: /api/contacts/contacts      /api/contacts/notes
Workouts: /api/workouts/workouts      /api/workouts/exercises
Movies:   /api/movies/movies          /api/movies/reviews
```

All routes support: `GET /` · `GET /:id` · `POST /` · `PUT /:id` · `DELETE /:id`

---

## Tips

- Data is in-memory and resets on server restart — that's fine for early weeks
- When you get to Week 3 (Auth), add the users store to `src/shared/db.js`
- When you get to Week 4 (DB), swap `createStore` calls to real SQL queries project by project
- Each ROADMAP.md has the specific fields and rules for that project's domain

# Book Library — Learning Roadmap

**Endpoints:** `GET/POST/PUT/DELETE /api/books/books` and `/api/books/authors`

---

## Week 1: Error Handling
- [ ] Wrap every route in try-catch
- [ ] Return 404 when book/author not found
- [ ] Return 500 on unexpected errors
- [ ] Add centralized error-handling middleware in index.js

## Week 2: Input Validation
- [ ] `title` — required, non-empty string
- [ ] `status` — required, must be one of: `want-to-read`, `reading`, `read`
- [ ] `totalPages` — optional, must be a positive integer if provided
- [ ] `genre` — optional string
- [ ] Return 400 with a descriptive message for each failure

## Week 3: Authentication
- [ ] Add POST /api/books/register and /api/books/login routes
- [ ] Generate a JWT on login
- [ ] Protect all book and author routes with auth middleware
- [ ] Return 401 / 403 on missing or invalid token

## Week 4: Relationships (One-to-Many)
- [ ] Books belong to an author (store authorId on book)
- [ ] GET /api/books/authors/:id/books — return all books by an author
- [ ] Validate authorId exists when creating a book

## Week 5: Pagination
- [ ] Accept `?page=1&limit=10` on GET /books
- [ ] Return `{ data, page, limit, total }` envelope
- [ ] Default: page 1, limit 20

## Week 6: Search & Filter
- [ ] `?status=reading` — filter by reading status
- [ ] `?genre=fiction` — filter by genre
- [ ] `?title=dune` — partial match on title

## Week 7: Business Logic
- [ ] PATCH /api/books/books/:id/progress — update `currentPage` field
- [ ] GET /api/books/books/:id — include a `percentComplete` computed field

## Week 8: Rate Limiting
- [ ] Limit to 100 requests per 15 minutes per IP
- [ ] Return 429 with Retry-After header

## Week 9: Caching
- [ ] Cache GET /books for 30 seconds
- [ ] Invalidate on POST, PUT, DELETE

## Week 10: Soft Delete
- [ ] Add `deletedAt` field; set on DELETE instead of removing
- [ ] Filter soft-deleted from all GETs
- [ ] GET /api/books/books/deleted — returns soft-deleted only

## Week 11: Tests
- [ ] Test: GET all returns array
- [ ] Test: POST creates record
- [ ] Test: GET by id returns correct record
- [ ] Test: PUT updates fields
- [ ] Test: DELETE removes record
- [ ] Test: validation rejects invalid status value

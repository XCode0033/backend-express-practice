# Movie Tracker — Learning Roadmap

**Endpoints:** `GET/POST/PUT/DELETE /api/movies/movies` and `/api/movies/reviews`

---

## Week 1: Error Handling
- [ ] Wrap every route in try-catch
- [ ] Return 404 when movie/review not found
- [ ] Return 500 on unexpected errors
- [ ] Add centralized error-handling middleware in index.js

## Week 2: Input Validation
- [ ] `title` — required, non-empty string
- [ ] `status` — required, must be one of: `want-to-watch`, `watching`, `watched`
- [ ] `rating` — optional, must be an integer between 1 and 10 if provided
- [ ] `year` — optional, must be a 4-digit integer if provided
- [ ] Return 400 with a descriptive message for each failure

## Week 3: Authentication
- [ ] Add POST /api/movies/register and /api/movies/login routes
- [ ] Generate a JWT on login
- [ ] Protect all movie and review routes with auth middleware
- [ ] Return 401 / 403 on missing or invalid token

## Week 4: Relationships (One-to-Many)
- [ ] Reviews belong to a movie (store movieId on review)
- [ ] GET /api/movies/movies/:id/reviews — return all reviews for a movie
- [ ] Validate movieId exists when creating a review

## Week 5: Pagination
- [ ] Accept `?page=1&limit=10` on GET /movies
- [ ] Return `{ data, page, limit, total }` envelope
- [ ] Default: page 1, limit 20

## Week 6: Search & Filter
- [ ] `?genre=action` — filter by genre
- [ ] `?status=watched` — filter by watch status
- [ ] `?minRating=7` — filter by minimum rating
- [ ] `?title=inception` — partial match on title

## Week 7: Business Logic
- [ ] GET /api/movies/stats — average rating of watched movies, count by status
- [ ] PATCH /api/movies/movies/:id/watch — mark as watched and set watchedAt timestamp

## Week 8: Rate Limiting
- [ ] Limit to 100 requests per 15 minutes per IP
- [ ] Return 429 with Retry-After header

## Week 9: Caching
- [ ] Cache GET /movies for 30 seconds
- [ ] Invalidate on POST, PUT, DELETE

## Week 10: Soft Delete
- [ ] Add `deletedAt` field; set on DELETE instead of removing
- [ ] Filter soft-deleted from all GETs
- [ ] GET /api/movies/movies/deleted — returns soft-deleted only

## Week 11: Tests
- [ ] Test: GET all returns array
- [ ] Test: POST creates record
- [ ] Test: GET by id returns correct record
- [ ] Test: PUT updates fields
- [ ] Test: DELETE removes record
- [ ] Test: validation rejects rating outside 1-10, invalid status

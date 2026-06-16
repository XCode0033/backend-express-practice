# Recipe Manager — Learning Roadmap

**Endpoints:** `GET/POST/PUT/DELETE /api/recipes/recipes` and `/api/recipes/ingredients`

---

## Week 1: Error Handling
- [ ] Wrap every route in try-catch
- [ ] Return 404 when recipe/ingredient not found
- [ ] Return 500 on unexpected errors
- [ ] Add centralized error-handling middleware in index.js

## Week 2: Input Validation
- [ ] `title` — required, non-empty string
- [ ] `servings` — required, must be a positive integer
- [ ] `prepTime` / `cookTime` — optional, must be positive numbers if provided
- [ ] `cuisine` — optional string
- [ ] Return 400 with a descriptive message for each failure

## Week 3: Authentication
- [ ] Add POST /api/recipes/register and /api/recipes/login routes
- [ ] Generate a JWT on login
- [ ] Protect all recipe and ingredient routes with auth middleware
- [ ] Return 401 / 403 on missing or invalid token

## Week 4: Relationships (One-to-Many)
- [ ] Ingredients belong to a recipe (store recipeId on ingredient)
- [ ] GET /api/recipes/recipes/:id/ingredients — return all ingredients for a recipe
- [ ] Validate recipeId exists when creating an ingredient

## Week 5: Pagination
- [ ] Accept `?page=1&limit=10` on GET /recipes
- [ ] Return `{ data, page, limit, total }` envelope
- [ ] Default: page 1, limit 20

## Week 6: Search & Filter
- [ ] `?cuisine=italian` — filter by cuisine
- [ ] `?maxTime=30` — filter by total time (prepTime + cookTime)
- [ ] `?title=pasta` — partial match on title

## Week 7: Business Logic
- [ ] PATCH /api/recipes/recipes/:id/favorite — toggle a boolean `isFavorite` field
- [ ] GET /api/recipes/recipes/favorites — return only favorited recipes

## Week 8: Rate Limiting
- [ ] Limit to 100 requests per 15 minutes per IP
- [ ] Return 429 with Retry-After header

## Week 9: Caching
- [ ] Cache GET /recipes for 30 seconds
- [ ] Invalidate on POST, PUT, DELETE
- [ ] Use in-memory Map; note where you'd swap in Redis

## Week 10: Soft Delete
- [ ] Add `deletedAt` field; set on DELETE instead of removing
- [ ] Filter soft-deleted from all GETs
- [ ] GET /api/recipes/recipes/deleted — returns soft-deleted only

## Week 11: Tests
- [ ] Test: GET all returns array
- [ ] Test: POST creates record
- [ ] Test: GET by id returns correct record
- [ ] Test: PUT updates fields
- [ ] Test: DELETE removes record
- [ ] Test: validation rejects missing title, non-integer servings

# Workout Log — Learning Roadmap

**Endpoints:** `GET/POST/PUT/DELETE /api/workouts/workouts` and `/api/workouts/exercises`

---

## Week 1: Error Handling
- [ ] Wrap every route in try-catch
- [ ] Return 404 when workout/exercise not found
- [ ] Return 500 on unexpected errors
- [ ] Add centralized error-handling middleware in index.js

## Week 2: Input Validation
- [ ] `name` — required for both workouts and exercises
- [ ] `sets` — required, must be a positive integer
- [ ] `reps` — required, must be a positive integer
- [ ] `weightLbs` — optional, must be a positive number if provided
- [ ] Return 400 with a descriptive message for each failure

## Week 3: Authentication
- [ ] Add POST /api/workouts/register and /api/workouts/login routes
- [ ] Generate a JWT on login
- [ ] Protect all workout and exercise routes with auth middleware
- [ ] Return 401 / 403 on missing or invalid token

## Week 4: Relationships (One-to-Many)
- [ ] Exercises belong to a workout (store workoutId on exercise)
- [ ] GET /api/workouts/workouts/:id/exercises — return all exercises for a workout
- [ ] Validate workoutId exists when creating an exercise

## Week 5: Pagination
- [ ] Accept `?page=1&limit=10` on GET /workouts
- [ ] Return `{ data, page, limit, total }` envelope
- [ ] Default: page 1, limit 20

## Week 6: Search & Filter
- [ ] `?muscleGroup=chest` — filter exercises by muscle group
- [ ] `?dateFrom=2024-01-01` — filter workouts from a date
- [ ] `?name=bench` — partial match on exercise name

## Week 7: Business Logic
- [ ] GET /api/workouts/exercises/records — return the max weightLbs per exercise name (personal records)
- [ ] GET /api/workouts/summary — total workouts this week, total sets

## Week 8: Rate Limiting
- [ ] Limit to 100 requests per 15 minutes per IP
- [ ] Return 429 with Retry-After header

## Week 9: Caching
- [ ] Cache GET /workouts for 30 seconds
- [ ] Invalidate on POST, PUT, DELETE

## Week 10: Soft Delete
- [ ] Add `deletedAt` field; set on DELETE instead of removing
- [ ] Filter soft-deleted from all GETs
- [ ] GET /api/workouts/workouts/deleted — returns soft-deleted only

## Week 11: Tests
- [ ] Test: GET all returns array
- [ ] Test: POST creates record
- [ ] Test: GET by id returns correct record
- [ ] Test: PUT updates fields
- [ ] Test: DELETE removes record
- [ ] Test: validation rejects non-integer sets/reps

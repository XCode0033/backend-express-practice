# Contact Manager — Learning Roadmap

**Endpoints:** `GET/POST/PUT/DELETE /api/contacts/contacts` and `/api/contacts/notes`

---

## Week 1: Error Handling
- [ ] Wrap every route in try-catch
- [ ] Return 404 when contact/note not found
- [ ] Return 500 on unexpected errors
- [ ] Add centralized error-handling middleware in index.js

## Week 2: Input Validation
- [ ] `name` — required, non-empty string
- [ ] `email` — optional, but must match email regex if provided
- [ ] `phone` — optional string
- [ ] `city` — optional string
- [ ] Return 400 with a descriptive message for each failure

## Week 3: Authentication
- [ ] Add POST /api/contacts/register and /api/contacts/login routes
- [ ] Generate a JWT on login
- [ ] Protect all contact and note routes with auth middleware
- [ ] Return 401 / 403 on missing or invalid token

## Week 4: Relationships (One-to-Many)
- [ ] Notes belong to a contact (store contactId on note)
- [ ] GET /api/contacts/contacts/:id/notes — return all notes for a contact
- [ ] Validate contactId exists when creating a note

## Week 5: Pagination
- [ ] Accept `?page=1&limit=10` on GET /contacts
- [ ] Return `{ data, page, limit, total }` envelope
- [ ] Default: page 1, limit 20

## Week 6: Search & Filter
- [ ] `?city=NYC` — filter by city
- [ ] `?name=john` — partial match on name
- [ ] `?email=gmail` — partial match on email domain

## Week 7: Business Logic
- [ ] PATCH /api/contacts/contacts/:id/tags — add/remove tags (store as array)
- [ ] GET /api/contacts/contacts?tag=work — filter by tag

## Week 8: Rate Limiting
- [ ] Limit to 100 requests per 15 minutes per IP
- [ ] Return 429 with Retry-After header

## Week 9: Caching
- [ ] Cache GET /contacts for 30 seconds
- [ ] Invalidate on POST, PUT, DELETE

## Week 10: Soft Delete
- [ ] Add `deletedAt` field; set on DELETE instead of removing
- [ ] Filter soft-deleted from all GETs
- [ ] GET /api/contacts/contacts/deleted — returns soft-deleted only

## Week 11: Tests
- [ ] Test: GET all returns array
- [ ] Test: POST creates record
- [ ] Test: GET by id returns correct record
- [ ] Test: PUT updates fields
- [ ] Test: DELETE removes record
- [ ] Test: validation rejects invalid email format

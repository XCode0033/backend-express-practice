# Finance Tracker — Learning Roadmap

**Endpoints:** `GET/POST/PUT/DELETE /api/finance/transactions` and `/api/finance/categories`

---

## Week 1: Error Handling
- [ ] Wrap every route in try-catch
- [ ] Return 404 when record not found (getById returns null)
- [ ] Return 500 with a message on unexpected errors
- [ ] Add a centralized error-handling middleware in index.js

## Week 2: Input Validation
- [ ] `description` — required, non-empty string
- [ ] `amount` — required, must be a number, non-zero
- [ ] `category` — optional but if provided, must be a string
- [ ] Return 400 with a descriptive message for each failure
- [ ] Test: POST with missing amount, wrong type, empty description

## Week 3: Authentication
- [ ] Add POST /api/finance/register and /api/finance/login routes
- [ ] Generate a JWT on login
- [ ] Add auth middleware that reads Bearer token from Authorization header
- [ ] Protect all transaction and category routes
- [ ] Return 401 when token is missing, 403 when invalid

## Week 4: Relationships (One-to-Many)
- [ ] Transactions belong to a category (store categoryId on transaction)
- [ ] GET /api/finance/categories/:id/transactions — return all transactions in a category
- [ ] Validate that categoryId exists when creating a transaction

## Week 5: Pagination
- [ ] Accept `?page=1&limit=10` on GET /transactions
- [ ] Return `{ data, page, limit, total }` envelope
- [ ] Default: page 1, limit 20
- [ ] Test: page beyond range returns empty data array, not an error

## Week 6: Search & Filter
- [ ] `?category=food` — filter by category name
- [ ] `?minAmount=10&maxAmount=100` — filter by amount range
- [ ] `?from=2024-01-01&to=2024-12-31` — filter by date range

## Week 7: Business Logic
- [ ] GET /api/finance/summary — total income, total expenses, net balance
- [ ] GET /api/finance/categories/:id/budget-status — spent vs budget limit

## Week 8: Rate Limiting
- [ ] Install `express-rate-limit`
- [ ] Limit to 100 requests per 15 minutes per IP on all /api/finance routes
- [ ] Return 429 with a Retry-After header when exceeded

## Week 9: Caching
- [ ] Cache GET /transactions response for 30 seconds
- [ ] Invalidate cache on any POST, PUT, or DELETE
- [ ] Use a simple in-memory Map; note where you'd swap in Redis

## Week 10: Soft Delete
- [ ] Add `deletedAt` field; set it on DELETE instead of removing the record
- [ ] Filter out soft-deleted records from all GETs
- [ ] Add GET /api/finance/transactions/deleted — returns only soft-deleted records

## Week 11: Tests
- [ ] Set up a test runner (jest or vitest)
- [ ] Test: GET all returns array
- [ ] Test: POST creates and returns record
- [ ] Test: GET by id returns correct record
- [ ] Test: PUT updates fields
- [ ] Test: DELETE removes record
- [ ] Test: validation rejects bad input (Week 2 rules)

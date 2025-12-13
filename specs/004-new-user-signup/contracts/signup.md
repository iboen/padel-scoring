# API Contract: Signup

- Method: POST
- Path: `/auth/signup`
- Auth: Public
- Description: Creates a new user account, returns a JWT and minimal user profile. On success, client should treat response as authenticated session.

## Request

Headers:

- `Content-Type: application/json`

Body (JSON):

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "Str0ng!Pass",
  "confirmPassword": "Str0ng!Pass"
}
```

Constraints:

- `name`: required, non-empty.
- `email`: required, valid email format.
- `password`: required, meets policy (≥8 chars, upper, lower, number, special).
- `confirmPassword`: optional; if present must match `password`.

## Responses

### 201 Created

```json
{
  "token": "<jwt>",
  "user": { "id": 1, "name": "Jane Doe", "email": "jane@example.com" }
}
```

Notes:

- `token` is a signed JWT with `sub` (user id) and `email` claims.

### 400 Bad Request (Validation)

```json
{
  "error": "VALIDATION_ERROR",
  "details": {
    "name": "Name is required",
    "email": "Valid email is required",
    "password": "At least 8 characters; At least one uppercase letter; ...",
    "confirmPassword": "Passwords do not match"
  }
}
```

### 409 Conflict (Duplicate Email)

```json
{ "error": "DUPLICATE_EMAIL", "message": "An account with that email already exists" }
```

### 500 Internal Server Error

```json
{ "error": "INTERNAL_SERVER_ERROR" }
```

Possible 500 subtype if misconfigured:

```json
{ "error": "SERVER_CONFIG_ERROR", "message": "JWT secret not configured" }
```

## Examples

Curl:

```bash
curl -X POST http://localhost:3001/auth/signup \
  -H 'Content-Type: application/json' \
  -d '{
    "name":"Jane Doe",
    "email":"jane@example.com",
    "password":"Str0ng!Pass",
    "confirmPassword":"Str0ng!Pass"
  }'
```

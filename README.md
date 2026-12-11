# MERN-FSD

A MongoDB and Express user-management API.

## Requirements

- Node.js 20.19 or newer
- MongoDB, running locally or available through a connection URI

## Setup

```powershell
npm install
Copy-Item .env.example .env
```

Set `MONGO_URI` in `.env`, then start the API:

```powershell
npm start
```

The server listens on port `5000` by default. Set `PORT` to change it.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Check server health |
| `POST` | `/api/users` | Create a user |
| `GET` | `/api/users` | List users |
| `GET` | `/api/users/:id` | Get a user |
| `PUT`, `PATCH` | `/api/users/:id` | Update a user |
| `DELETE` | `/api/users/:id` | Delete a user |

Create a user with JSON fields `name`, `email`, and `password`; `age` and
`role` are optional. Passwords are hashed before storage and are not included
in API responses.

Run the test suite with `npm test`.

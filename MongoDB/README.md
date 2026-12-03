# MongoDB Admin API

## Setup

1. Extract this ZIP.
2. Open the extracted project folder in VS Code.
3. Open a terminal in this folder and run:

   ```powershell
   npm install
   ```

4. Copy `.env.example` to a new file named `.env`.
5. In `.env`, replace the MongoDB username, password, and cluster host with your own MongoDB Atlas connection details. Do not share `.env`.
6. In MongoDB Atlas, allow your current IP address under **Security → Network Access**.
7. Start the API:

   ```powershell
   npm run dev
   ```

## Base URL

`http://localhost:5001`

## Endpoints

| Method | URL | Purpose |
|---|---|---|
| GET | `/` | Check server |
| POST | `/api/admins` | Create admin |
| GET | `/api/admins` | List admins |
| GET | `/api/admins/:id` | Get admin by ID |

## Create admin request

Send a POST request to `http://localhost:5001/api/admins` with JSON:

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "ChangeThisPassword123"
}
```

Passwords are hashed with bcrypt before being stored. Never commit or share your `.env` file.

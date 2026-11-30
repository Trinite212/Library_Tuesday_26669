<<<<<<< HEAD
# Library Desk frontend

A React and Vite frontend for student sign-in and registration, book browsing,
and library office management. It uses Axios for API requests and does not keep
application records or credentials in browser storage.

## Run locally

1. Install Node.js.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL` to the base
   URL of your backend API. For example, `http://localhost:8081/api`.
4. Run `npm run dev`.

Use `npm run build` to create a production build.

## API connection

The frontend expects these routes by default. If your backend uses different
route names or request/response fields, update the corresponding service in
`src/services/` to match it.

| Action | Request |
| --- | --- |
| Sign in | `POST /auth/login` with `username` and `password` |
| Register a student | `POST /students/register` with `studentId`, `email`, `username`, and `password` |
| Load books | `GET /books/all`, returning a list or `{ "data": [] }` |
| Load offices | `GET /offices/all`, returning a list or `{ "data": [] }` |
| Register an office | `POST /offices/save` with `name` and `officeNumber` |
| Update an office | `PUT /offices/update/by-number/{officeNumber}` with `name` and `officeNumber` |
| Delete an office | `DELETE /offices/delete/by-number/{officeNumber}` |

The API base URL is read from `VITE_API_BASE_URL` in
`src/services/apiClient.js`. The frontend has not been connected to or tested
against a backend.
=======
# Library_Tuesday_26669
>>>>>>> 7cc0659e789356bd5de05774e1999fab4b4513d1

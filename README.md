# Mini Event & Vendor Listing Homepage

A React and Express application for browsing event and wedding vendors. The homepage supports vendor-name search, category, event, and city filters, plus a featured-vendor strip. Vendor records are stored in MongoDB.

## Live Demo

- **Website:** [mini-event-vendor-listing-homepage.vercel.app](https://mini-event-vendor-listing-homepage.vercel.app/)
- **API:** [mini-event-vendor-listing-homepage.onrender.com](https://mini-event-vendor-listing-homepage.onrender.com)

## Requirements

- Node.js
- Postman (To test the APIs)
- A MongoDB instance, local or hosted

## Installation

To run the project locally, follow these steps:

1. **Clone the Repository:** `git clone https://github.com/anandprakash01/Mini-Event-Vendor-Listing-Homepage`.

2. **Backend/Server Setup:**
   - Navigate to the project directory: `cd Mini-Event-Vendor-Listing-Homepage`.
   - Create a .env file in the server directory and add your environment variables (such as MongoDB URI, JWT secret key, etc.)
   - Install dependencies: `npm install`.

3. **Frontend/Client Setup (React):**
   - Navigate to client in the project directory: `cd Mini-Event-Vendor-Listing-Homepage/client`.
   - Install dependencies: `npm install`.

4. **Running the Application:**
   - Start the backend/server: `npm start`.
   - Start the frontend/client: `npm run dev`.

Set the values in `server/.env`:

```dotenv
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mini-event-vendors
JWT_SECRET_KEY=replace-with-a-random-secret-at-least-32-characters-long
JWT_EXPIRE=7d
```

`MONGO_URI` must point to a running MongoDB database. `JWT_SECRET_KEY` is required and must be at least 32 characters. `PORT` defaults to `5000` and `JWT_EXPIRE` defaults to `7d` if omitted.

Open the local URL printed by Vite (normally `http://localhost:5173`). The client calls `http://localhost:5000/api` by default. To use a different API base URL, create `client/.env` and set:

```dotenv
VITE_API_BASE_URL=http://localhost:5000/api
```

Restart Vite after changing environment variables.

## Vendor Data

The homepage can only show records that exist in the MongoDB database configured by `MONGO_URI`. If the API is reachable but the database contains no vendor documents, the page displays “No matching vendors found.” Search and filters can also return no results when no records match the selected values.

Sample records are defined in `server/src/seed/seedVendors.js`. The seeder currently imports the model from an outdated path (`features/vendors`) instead of `modules/vendor`; update that import to `../modules/vendor/vendor.model.js` before running the seeder. **The seeder deletes all existing vendor records before inserting its samples.**

## API

All endpoints are prefixed with `/api`:

| Method | Path                   | Description                                         |
| ------ | ---------------------- | --------------------------------------------------- |
| `GET`  | `/api`                 | API health response                                 |
| `GET`  | `/api/vendors`         | List vendors; accepts optional filters below        |
| `GET`  | `/api/vendors/filters` | Return distinct cities, categories, and event types |
| `GET`  | `/api/vendors/:id`     | Get a vendor by MongoDB ID                          |

`GET /api/vendors` accepts these query parameters:

- `search`: case-insensitive match against the vendor name
- `event`: exact, case-insensitive match against an event type
- `category`: exact, case-insensitive category match
- `city`: exact, case-insensitive city match
- `topOnly=true`: return only featured vendors

For example: `http://localhost:5000/api/vendors?category=Wedding%20Venues&city=Jaipur`

## 👤 Author

**Anand Prakash**

- **GitHub:** [@anandprakash01](https://github.com/anandprakash01)

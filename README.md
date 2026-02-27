# Luxury House Backend

A simple Node.js/Express backend that provides REST APIs for menus, reviews, and bookings. The frontend (`index.html`) interacts with the endpoints under `/api/*`.

## Setup

1. **Install dependencies**
   ```bash
   cd "c:\Users\fahim\Desktop\my webiii"
   npm install
   ```

2. **Run the server**
   ```bash
   npm start
   ```
   The backend listens on port 3000 by default. Open your browser at `http://localhost:3000` to view the website.

3. **Database**
   A SQLite database file (`data.db`) will be created automatically in the project root. It contains three tables:
   - `menus` (id, name, description, category, price, image)
   - `reviews` (id, name, rating, comment, created)
   - `bookings` (id, name, email, phone, date, time, guests, notes, property)

   You can also insert records manually using sqlite3 CLI or through the provided POST endpoints.

## API Endpoints

The site uses Netlify Functions hosted at `/api/*`. You will need a Supabase database and the following environment variables set in Netlify:

- `SUPABASE_URL` – your Supabase project URL
- `SUPABASE_KEY` – a service role key (keep it secret!)

After deployment the same routes are available:

| Method | Path          | Description                        |
|--------|---------------|------------------------------------|
| GET    | `/api/menus`   | Retrieve all menu items            |
| POST   | `/api/menus`   | Add a new menu item                |
| GET    | `/api/reviews` | Retrieve latest 6 reviews          |
| POST   | `/api/reviews` | Submit a review                    |
| GET/POST| `/api/bookings`| View or make a booking            |

These functions live in `netlify/functions` and are triggered automatically by Netlify when the corresponding path is requested.
All POST endpoints expect JSON bodies (`Content-Type: application/json`).

## Frontend Integration

The existing `index.html` has been updated to no longer rely on PocketBase. The following functions demonstrate how the data is fetched:

- `loadMenus()` & `loadReviews()` use `fetch()` to call the above endpoints and populate the page.
- Forms for bookings and reviews send POST requests to the backend.

No CORS issues occur since the server also serves the static files.

## Development

Feel free to expand the backend with authentication, administration UI, or migrate to a different database. This basic server is intentionally minimal to keep the project self-contained.

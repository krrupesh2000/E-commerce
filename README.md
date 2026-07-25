# E-Commerce Practice App

A React + Vite e-commerce UI built as a practice project. It includes product browsing, category filtering, cart management, wishlist handling, and login flow.

## Features

- Product listing with category filters
- Add/remove items from cart and wishlist
- Quantity controls and price summary
- Auth login screen with local token persistence
- Responsive UI with modern styling

## Tech Stack

- React
- Vite
- React Router
- Context API + reducer state management

## Run locally

1. Install dependencies
   ```bash
   npm install
   ```
2. Start the development server
   ```bash
   npm run dev
   ```
3. Build for production
   ```bash
   npm run build
   ```

## Demo credentials

Use the following test account for the login flow:

```json
{
  "email": "john@mail.com",
  "password": "changeme"
}
```

## Notes for GitHub upload

- The app uses hash-based routing, so it is friendly for static hosting.
- The production build is generated with `npm run build`.
- If you deploy to GitHub Pages, the Vite base path is already set to a relative path for smoother hosting.

## API sources

- Products: https://fakeapi.platzi.com/
- Authentication: https://fakeapi.platzi.com/en/rest/auth-jwt/
# E-commerce
# E-commerce
# E-commerce

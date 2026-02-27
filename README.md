# Madurai Tourism Web Application 🛕

A premium tourism website for Madurai, built with React + Vite, Supabase, and Resend.

## Local Development

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment**:
   - Create a `.env` file in the root (based on `.env.example`).
   - Add your Supabase and Resend credentials.

3. **Start Frontend**:
   ```bash
   npm run dev
   ```
   *Note: Standard `npm run dev` only starts the frontend. Testing the email functionality locally requires the Vercel CLI.*

### Testing API Routes (Emails) Locally

The email notification uses a **Vercel Serverless Function** located in `api/send-email.js`. To test this locally:
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel dev` instead of `npm run dev`.

## Deployment

This project is optimized for deployment on **Vercel**:
1. Push your code to a GitHub repository.
2. Connect the repository to Vercel.
3. Add your environment variables in the Vercel Dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `RESEND_API_KEY`
   - `ADMIN_EMAIL`

## Tech Stack
- **Frontend**: React, Vite, React Icons, React Scroll
- **Database**: Supabase
- **Emails**: Resend (via Vercel Serverless Functions)
- **Deployment**: Vercel

# CoverLetterGen - AI Powered Cover Letter SaaS

Built with:
- **Framework:** Next.js 15+ (App Router)
- **Styling:** Tailwind CSS v4
- **Auth:** Clerk
- **Database:** Neon PostgreSQL + Drizzle ORM
- **AI:** GitHub Models (GPT-4o)

## Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   Create a `.env.local` file (template provided) and fill in the following:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` & `CLERK_SECRET_KEY`: Get these from [Clerk Dashboard](https://dashboard.clerk.com).
   - `DATABASE_URL`: Get your connection string from [Neon.tech](https://neon.tech).
   - `GITHUB_TOKEN`: Get a Personal Access Token from GitHub to use the Models API.

3. **Database Migration:**
   ```bash
   npx drizzle-kit push
   ```

4. **Run Locally:**
   ```bash
   npm run dev
   ```

## Key Features
- **Public Landing Page:** High-converting design with Clerk integration.
- **Protected Dashboard:** Secure routes managed by Clerk Middleware.
- **AI Generation:** Real-time (stream-like) generation using GitHub Models endpoint.
- **Persistence:** All generated letters are saved to Neon PostgreSQL.
- **Split-Screen Editor:** Seamless experience with Markdown rendering.

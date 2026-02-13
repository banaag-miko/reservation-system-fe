This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started
1. npm install
2. run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

3. add .env

**Technologies/Libraries**
- Next.js 16 (App Router)
- TypeScript
- React Hook Form + Zod validation
- Shadcn UI components
- Tailwind CSS
- Axios
- Tanstack React Query

### Page 1: Reservations Overview
- View all reservations (sorted newest to oldest)
- PIN confirmation form
- Real-time status updates (Confirmed/Pending)
- Auto-refresh every 30 seconds

### Page 2: New Reservation
- Form with validation:
  - First Name (2-50 characters)
  - Last Name (2-50 characters)
  - Phone Number (10-15 digits)
  - Reservation Time (minimum 1 hour in future)
- Generates unique 6-digit PIN
- PIN displayed only once with copy-to-clipboard
- Clear confirmation screen with all details
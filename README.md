# BillFlow – Role-based SaaS Billing Portal

A complete SaaS billing and subscription management portal with role-based access control.

## Features
- Role-based access: Admin, User, Viewer
- Switch between users to test different permission levels
- Plan management (Starter / Pro / Enterprise)
- Invoice history with download option
- User management with role editing (admin only)
- Notification settings with toggle switches
- API key viewer with show/hide

## Tech Stack
- React 18 + Vite
- Tailwind CSS
- All state in React (no backend)
- lucide-react icons

## Run Locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Push to GitHub
2. Import on vercel.com → Deploy

## Roles
| Role   | Can view users | Can change roles | Can change plans |
|--------|---------------|-----------------|-----------------|
| Admin  | ✅             | ✅               | ✅               |
| User   | ✅             | ❌               | ✅               |
| Viewer | ✅             | ❌               | ❌               |

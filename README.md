# Jhon Mark Orongan's Project Portfolio

This is a Next.js portfolio with a dynamic project route, loading state, error state, and not-found state.

## Lab answers

1. **Why do we `await params` in Next.js 16?**  
   Route parameters are provided asynchronously, so `await params` retrieves the resolved `slug` before the page uses it.

2. **When does `loading.tsx` show, and when does `error.tsx` show?**  
   `loading.tsx` shows while route content is loading or suspended, while `error.tsx` shows when an exception occurs in the route segment.

3. **Why must `error.tsx` start with `"use client"`?**  
   An error boundary is interactive and uses React state and event handling, so Next.js requires it to be a Client Component.

## Useful routes

- `/projects` — lists all projects
- `/projects/personal-nextjs-site` — example project page
- `/projects/broken` — demonstrates the error state
- `/projects/anything-else` — demonstrates the not-found state

## Run locally

```bash
npm install
npm run dev
```

# Project: Achaar Website

This project is a Next.js application for an "Achaar" (pickle) business.

## Tech Stack
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS 4
- **Components:** shadcn/ui (Radix UI)
- **State Management:** React Context (Cart, Admin)
- **Icons:** Lucide React

## Project Structure
- `app/`: Contains the application routes and layouts.
  - `admin/`: Admin dashboard and login.
  - `cart/`: Shopping cart page.
  - `products/`: Product listing and detail pages.
- `components/`: Reusable UI components.
  - `ui/`: shadcn/ui primitive components.
- `lib/`: Utility functions, contexts, and data fetching logic.
- `hooks/`: Custom React hooks.
- `public/`: Static assets (images, icons).

## Conventions
- **Components:** Use functional components with TypeScript.
- **Styling:** Use Tailwind CSS utility classes. Prefer CSS variables for colors if defined in `globals.css`.
- **Naming:** 
  - Components: PascalCase (e.g., `ProductCard.tsx`)
  - Utilities/Hooks: camelCase (e.g., `useToast.ts`)
- **Icons:** Use `lucide-react` for icons.

## Workflows
- **New Components:** Add reusable components to `components/` and primitives to `components/ui/`.
- **Data:** Manage product data and mock data in `lib/data.ts`.
- **State:** Use provided contexts in `lib/` for global state (Cart, Admin).

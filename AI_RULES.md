# AI Rules & Guidelines for lat-d-go

This document outlines the tech stack, architectural rules, and library usage guidelines for **lat-d-go** (Streaming application for movies, series, and live TV).

## Tech Stack

*   **React 18 & TypeScript**: For building a robust, type-safe, and highly interactive user interface.
*   **Tailwind CSS**: For rapid, responsive, and modern utility-first styling.
*   **React Router**: For client-side routing, keeping all route definitions centralized in `src/App.tsx`.
*   **Shadcn/ui & Radix UI**: For accessible, pre-built, and highly customizable UI components (e.g., Dialogs, Dropdowns, Tabs).
*   **Lucide React**: For a consistent, clean, and modern icon library.
*   **React Hot Toast**: For displaying elegant, non-blocking toast notifications to the user.

## Library Usage Rules

### 1. UI Components & Styling
*   **Rule**: Always prioritize **Shadcn/ui** and **Radix UI** components for standard UI elements (buttons, inputs, modals, dropdowns, carousels).
*   **Rule**: Use **Tailwind CSS** exclusively for styling. Avoid writing custom CSS files or inline styles. Ensure all designs are fully responsive (mobile-first approach).

### 2. Icons
*   **Rule**: Use **Lucide React** for all iconography. Do not install or import other icon libraries unless specifically requested.

### 3. Routing
*   **Rule**: Keep all application routes defined inside `src/App.tsx`. Pages should be placed in the `src/pages/` directory, and reusable components in `src/components/`.

### 4. State Management & Data Fetching
*   **Rule**: Keep state management simple. Use React's built-in `useState`, `useContext`, and `useReducer` hooks. Avoid introducing heavy state management libraries unless absolutely necessary.

### 5. Notifications & Feedback
*   **Rule**: Use **React Hot Toast** to inform users about important events (e.g., "Added to watchlist", "Error loading stream", "Logged in successfully").

### 6. Media Streaming
*   **Rule**: Use standard HTML5 `<video>` elements or lightweight React wrappers for video playback, ensuring support for HLS/DASH streams where applicable for live TV and movies.
# Личный кабинет проживающего

React SPA for the Resident's Personal Account (dormitory management system), built from Figma design.

## Tech Stack

- **React 19** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS v4** for styling
- **React Router** for navigation
- **Lucide React** for icons

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── Sidebar.tsx    # Navigation sidebar
│   ├── Header.tsx     # Page header with title/subtitle
│   ├── Hero.tsx       # Top section with info cards
│   ├── Card.tsx       # Base card component
│   ├── PersonalInfoCard.tsx
│   ├── DormCard.tsx
│   ├── PaymentWidget.tsx
│   ├── Announcements.tsx
│   ├── RequestsTable.tsx
│   ├── Footer.tsx
│   └── Layout.tsx     # App layout with sidebar
├── pages/
│   ├── LoginPage.tsx
│   ├── HomePage.tsx
│   └── DocumentsPage.tsx
├── App.tsx
└── index.css
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Routes

- `/login` — Login page
- `/` — Home dashboard
- `/documents` — Documents page
- `/applications` — Applications (placeholder)
- `/finance` — Finance (placeholder)
- `/announcements` — Announcements (placeholder)

## Design

- Pixel-perfect layout based on Figma design (file ID: 8N4iZLYKUpSBtn8jstlBm0)
- Design tokens: accent `#5b65dd`, backgrounds `#fafafc`, `#eeeefc`
- Responsive: mobile sidebar with hamburger menu, stacked cards on small screens

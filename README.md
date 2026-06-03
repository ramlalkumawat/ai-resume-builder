# AI Resume Builder

AI Resume Builder is a responsive React application for creating, editing, previewing, downloading, and managing professional resumes. It uses dummy authentication, Local Storage persistence, multiple resume templates, AI-style writing suggestions, and a mobile-first SaaS interface.

## Features

- Dummy login and signup UI
- Resume dashboard with create, edit, duplicate, delete, and empty states
- Live resume builder with preview
- Personal details, education, experience, skills, projects, certifications, achievements, languages, and social links
- Profile image upload
- Drag-and-drop section reordering
- Multiple resume templates
- Role-based AI suggestions for summaries, skills, and project descriptions
- Progress indicator and form validation
- Light and dark mode
- Toast notifications, loading states, and friendly error handling
- PDF download using `html2canvas` and `jsPDF`
- Local Storage data persistence
- Beginner-friendly comments throughout source files

## Folder Structure

```text
src/
  assets/          Static project assets
  components/      Reusable UI, layout, and resume components
  context/         Auth, resume, toast, and theme providers
  data/            Dummy resumes, templates, and AI suggestion data
  hooks/           Reusable custom hooks
  pages/           Route-level screens
  styles/          Global Tailwind CSS
  utils/           Storage, validation, PDF, and formatting helpers
```

## Installation

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal, usually `http://localhost:5173`.

## Technologies Used

- React.js with functional components and Hooks
- React Router
- Context API
- Tailwind CSS
- Local Storage
- html2canvas
- jsPDF
- lucide-react
- Vite

## Screenshots

Add screenshots here after running the app:

- Dashboard
- Builder form
- Resume preview
- Mobile layout

## Future Improvements

- Real authentication and backend database
- AI API integration for dynamic suggestions
- More templates and cover letter builder
- Resume score analysis
- Cloud sync and sharing links
- ATS keyword matching

## Deployment Guide

1. Run `npm run build`.
2. Deploy the generated `dist` folder to Netlify, Vercel, GitHub Pages, or any static host.
3. For Vercel, import the repository and use the default Vite settings.

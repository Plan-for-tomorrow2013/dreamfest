# DreamFest 🎪

A festival management app built as part of my studies at Dev Academy Aotearoa. DreamFest lets festival organisers manage locations and events across a three-day programme.

## What I built

**Database & Server**
- Implemented all database functions connecting routes to a SQLite database using Knex
- Built `getAllLocations` and `getLocationById` queries
- Built `getEventsByDay` using a JOIN across events and locations tables
- Implemented full CRUD for events — add, edit, delete and get by ID
- Built `updateLocation` for editing location details
- Handled 404 responses for missing events

**Frontend**
- Connected React components to the API using React Query
- Used `useQuery` to fetch locations and schedule data
- Used `useMutation` for creating, updating and deleting events

**Quality & Stretch**
- Accessibility audit using the WAVE browser extension
- Keyboard navigation testing across multiple views
- Completed frontend and backend tests for delete functionality
- Image optimisation — converted images to better performing formats

## Stack
TypeScript · React · Node.js · SQLite · Knex · React Query · CSS

## Status
✅ Completed — passed Dev Academy CP02 Software Quality assessment

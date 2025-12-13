# Next.js Dashboard

A modern, full-featured dashboard application built with Next.js 14 and React 18. This application demonstrates integration with multiple external APIs to display user data, posts, and character information in an intuitive interface.

## 🚀 Quick Start

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

### Build for Production

```bash
npm run build
npm start
```

## 📱 Features

This dashboard application includes the following pages:

- **Homepage (/)** - Dashboard overview showing statistics, users, and characters
- **Users (/users)** - List of all users from JSONPlaceholder API
- **User Details (/users/[id])** - Detailed view of a specific user with their posts
- **Characters (/characters)** - Rick & Morty characters with status filtering
- **Settings (/settings)** - Application settings and preferences

## 🔧 Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **JavaScript** (ES6+)

## 🌐 External APIs Used

- **JSONPlaceholder** - User and post data
  - https://jsonplaceholder.typicode.com/users
  - https://jsonplaceholder.typicode.com/posts
  
- **Rick and Morty API** - Character data
  - https://rickandmortyapi.com/api/character

## � Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Creates an optimized production build
- `npm start` - Starts the production server
- `npm run lint` - Runs ESLint to check code quality

## 📄 License

This is a test project for educational purposes.
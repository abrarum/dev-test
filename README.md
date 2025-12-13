# Messy Next.js Dashboard

A intentionally messy Next.js application designed to test refactoring and code quality improvement skills. This application is **functional but has numerous code quality issues** that need to be addressed.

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

## 🐛 Known Issues (By Design)

This application contains intentional code quality issues for educational purposes:

### Performance Issues
- Multiple redundant API calls on the same page
- Fetching data on every render
- Sequential API calls that could be parallelized
- No caching or memoization
- Inefficient filtering (re-fetching from API instead of client-side filtering)

### Code Quality Issues
- Inline styles mixed with CSS modules
- Copy-pasted code blocks
- Long, unreadable functions
- Nested ternaries for conditional rendering
- Poor state management with prop drilling
- Inconsistent naming conventions
- Unused variables and imports

### UX Issues
- Inconsistent loading states
- Settings don't persist (by design)
- Poor error handling
- Inconsistent spacing and styling

## 📝 Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Creates an optimized production build
- `npm start` - Starts the production server
- `npm run lint` - Runs ESLint to check code quality

## 🎯 Refactoring Opportunities

Candidates should consider:
1. Consolidating API calls and implementing caching
2. Creating reusable components
3. Implementing proper state management
4. Consistent styling approach
5. Better error handling
6. Proper loading states
7. Code organization and structure
8. Performance optimizations

## 📄 License

This is a test project for educational purposes.
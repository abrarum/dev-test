# Code Quality Issues Reference

This document lists all intentional code quality issues in this project for educational purposes.

## 📍 Inefficient API Usage

### Homepage (`app/page.js`)
- **Lines 15-24**: Fetches `/api/stats` 
- **Lines 26-33**: Fetches users from JSONPlaceholder
- **Lines 35-42**: Fetches users AGAIN (redundant!)
- **Lines 44-51**: Fetches characters from Rick & Morty API
- **Lines 53-60**: Fetches characters AGAIN (redundant!)
- **Lines 62-68**: Fetches `/api/stats` AGAIN (third time!)
- All fetches are sequential instead of parallel
- No caching or memoization

### Users Page (`app/users/page.js`)
- **Lines 12-22**: Fetches users
- **Lines 24-31**: Fetches users AGAIN (duplicate)
- **Lines 33-38**: Fetches users on EVERY RENDER (no dependency array!)

### User Detail Page (`app/users/[id]/page.js`)
- **Lines 18-30**: Fetches user data
- **Lines 32-41**: Fetches SAME user data again
- **Lines 43-53**: Fetches SAME user data THIRD time
- **Lines 55-70**: Fetches posts (sequential, should be parallel with user fetch)
- **Lines 72-81**: Fetches posts AGAIN (redundant)

### Characters Page (`app/characters/page.js`)
- **Lines 20-22**: Re-fetches from API when filter changes instead of client-side filtering
- **Lines 34-36**: Fetches on every render (inefficient)
- **Lines 60-73**: Makes new API call for each filter instead of filtering existing data

## 🎨 Messy Frontend Code

### Inline Styles Mixed Everywhere
- All pages use inline styles instead of CSS classes
- Some CSS modules exist (`styles/Home.module.css`, `styles/Components.module.css`) but aren't used
- Inconsistent spacing values (15px, 16px, 20px used interchangeably)

### Nested Ternaries
- **`app/page.js` line 74**: Deeply nested ternary for stats rendering
- **`app/characters/page.js` line 144**: Nested ternary for loading/error/data states

### Long Functions
- **`app/page.js`**: 130+ lines in one component
- **`app/users/[id]/page.js`**: 200+ lines in one component
- **`app/characters/page.js`**: 230+ lines in one component

### Copy-Pasted Code
- User card rendering duplicated on homepage and users page
- Loading states duplicated across all pages
- Error handling duplicated across all pages

## 🔧 Poor State Management

### Scattered useState
- **`app/page.js`**: 7 different useState hooks
- **`app/settings/page.js`**: 10 different useState hooks
- No centralized state management
- Multiple sources of truth for same data

### Prop Drilling
- Settings page has 6 separate state variables that could be one object
- Each setting has its own handler function (could be generalized)

## 📦 Duplicate Components

### `components/` Directory
- `UserCard.js` and `UserCardAlt.js` - Nearly identical components
- `LoadingSpinner.js` and `Loader.js` - Duplicate loading components
- None of these components are actually used in the app!

### `utils/` Directory
- `api.js`: Contains 3 different functions that all fetch users (`fetchUsers`, `fetch_users_alt`, `GetUsers`)
- `api.js`: Contains 2 functions that fetch characters (`getCharacters`, `fetchCharacters`)
- `helpers.js`: Multiple unused functions (`unusedHelper`, `formatDateTime`, etc.)
- Inconsistent naming: camelCase, snake_case, and PascalCase mixed

## 🐛 UX Issues

### Inconsistent Loading States
- Homepage shows "Loading..." text
- Users page shows "Loading users..."
- Characters page shows "Loading characters..."
- Settings page shows different loading message
- No consistent loading component

### Poor Error Handling
- Some pages show raw error messages
- Inconsistent error styling
- No retry mechanism
- No graceful degradation

### Settings Don't Persist
- **`app/settings/page.js`**: Form submits but doesn't persist (by design)
- Warning message tells users about this issue

### No Empty States
- Most pages eventually show data, but empty state handling is inconsistent

## 🎯 Code Smells

### Unused Imports/Variables
- `utils/api.js`: `UNUSED_CONSTANT`, `another_unused_var`
- `utils/helpers.js`: `MAX_ITEMS`, `MIN_ITEMS`

### Inconsistent Naming
- `utils/api.js`: Mix of camelCase, snake_case, and PascalCase
- Function names: `fetchUsers`, `fetch_users_alt`, `GetUsers`

### Overly Complex Logic
- **`utils/helpers.js` `checkUserStatus`**: Deeply nested if statements
- **`utils/helpers.js` `getStatusColor`**: Could use simple object lookup
- **`app/characters/page.js` `handleFilterChange`**: Multiple if-else instead of direct assignment

### Magic Numbers
- Inline timeout values (500ms, 300ms, 100ms)
- No constants defined for timing values
- Hardcoded pagination (slice(0, 6), slice(0, 8))

## 🏗️ Structural Issues

### No Component Hierarchy
- Everything is in page files
- No reusable components actually used
- Massive page components instead of smaller, focused components

### Inconsistent File Organization
- Some CSS modules exist but aren't imported
- Components exist but aren't used
- Utils exist but aren't utilized

## 📋 Missing Best Practices

### No Loading Skeletons
- Just text "Loading..." instead of skeleton screens

### No Request Deduplication
- Same API called multiple times simultaneously

### No Error Boundaries
- Errors could crash entire pages

### No TypeScript
- No type safety (though this could be added as a refactoring task)

### Images Not Optimized
- Using `<img>` instead of Next.js `<Image>` component
- ESLint warnings about this

## ✅ What Works

Despite all these issues, the application:
- Builds successfully
- Runs without crashes
- Fetches real data from APIs
- Has functional navigation
- Displays data correctly (once loaded)
- Has working filters on characters page
- Has working mock API endpoints

This demonstrates "functional but messy" code that needs refactoring!

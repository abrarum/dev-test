# Refactoring Tasks

This project contains intentional code quality issues. Your task is to improve specific areas of the codebase. **You do NOT need to fix everything** - focus on completing the tasks below.

## Time Estimate
⏱️ **1-2 hours total**

---

## Task 1: Fix API Performance Issues on Homepage (Backend/Performance)
**Estimated time: 20-30 minutes**

### Problem
The homepage (`app/page.js`) makes **6 redundant API calls** when it loads:
- Fetches `/api/stats` **3 times**
- Fetches users **2 times**  
- Fetches characters **2 times**

### Your Task
1. Eliminate all redundant API calls - each endpoint should be called **only once**
2. Make the remaining API calls run **in parallel** instead of sequentially
3. Ensure the page still displays all data correctly

### Success Criteria
- Homepage loads with exactly 3 API calls (stats, users, characters)
- All data displays correctly
- No console errors or warnings

---

## Task 2: Implement Client-Side Filtering (Frontend)
**Estimated time: 20-30 minutes**

### Problem
The Characters page (`app/characters/page.js`) refetches data from the API every time you change the filter (Alive/Dead/Unknown). This is inefficient.

### Your Task
1. Fetch all characters **once** when the page loads
2. Implement **client-side filtering** - filter the data in the browser instead of making new API calls
3. Keep the filter buttons working exactly as they do now

### Success Criteria
- Characters fetch only happens once on page load
- Filter buttons still work correctly
- No API calls when changing filters
- All character data displays properly

---

## Task 3: Create a Reusable Component (Frontend/Refactoring)
**Estimated time: 20-30 minutes**

### Problem
The Users page and User Detail page both have copy-pasted loading state UI. There are also unused duplicate components in the `/components` folder.

### Your Task
1. Create **one** reusable `LoadingState` component in `/components`
2. Use it to replace the inline loading states in:
   - `app/users/page.js`
   - `app/users/[id]/page.js`
3. The component should accept a customizable loading message

### Success Criteria
- Single reusable component in `/components/LoadingState.js`
- Used in at least 2 different pages
- Loading states display correctly with custom messages

---

## Task 4: Fix User Detail Page API Calls (Backend/Performance)
**Estimated time: 15-20 minutes**

### Problem
The User Detail page (`app/users/[id]/page.js`) makes **5 redundant API calls**:
- Fetches the user data **3 times**
- Fetches posts **2 times**
- User and posts are fetched **sequentially** (should be parallel)

### Your Task
1. Fetch user data **only once**
2. Fetch posts data **only once**
3. Make both API calls run **in parallel** using `Promise.all()`

### Success Criteria
- Only 2 API calls total (1 for user, 1 for posts)
- Both calls execute in parallel
- Page displays user info and posts correctly

---

## Bonus Task (Optional): Improve Code Organization
**Estimated time: 15-20 minutes**

### Problem
API fetch logic is duplicated across multiple files with inconsistent naming in `utils/api.js`.

### Your Task
1. Create **one** clean utility function for fetching users: `fetchUsers()`
2. Create **one** clean utility function for fetching characters: `fetchCharacters()`
3. Use these functions in the homepage instead of inline `fetch()` calls
4. Remove duplicate/unused functions from `utils/api.js`

### Success Criteria
- Clean, reusable API functions in `utils/api.js`
- Homepage uses these utility functions
- No duplicate function definitions

---

## Testing Your Changes

After each task, verify your changes work:

```bash
# Install dependencies (if not done already)
npm install

# Run the development server
npm run dev

# Open http://localhost:3000 and test:
# - Homepage loads and displays data
# - Users page and user details work
# - Characters page and filters work
# - No errors in browser console

# Build to ensure no errors
npm run build
```

---

## Submission Guidelines

1. ✅ Complete at least **Tasks 1-3** (required)
2. ✅ Task 4 is recommended
3. ✅ Bonus task is optional
4. ✅ Ensure `npm run build` completes successfully
5. ✅ Test all pages work correctly in the browser

**Note**: You don't need to fix ALL the issues in the codebase - focus on the specific tasks above. The goal is to demonstrate your refactoring skills, not to rewrite the entire application.

---

## Evaluation Criteria

You will be evaluated on:
- ✅ **Code Quality**: Clean, readable code
- ✅ **Problem Solving**: Efficient solutions to the problems
- ✅ **React Best Practices**: Proper use of hooks, components, etc.
- ✅ **Performance**: Reduced API calls, optimized rendering
- ✅ **Testing**: Verifying your changes work correctly

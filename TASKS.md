# Refactoring Challenge

This project is a functional Next.js application that needs refactoring. Your task is to improve specific areas of the codebase. **You do NOT need to fix everything** - focus on completing the tasks below.

## Time Estimate
⏱️ **1-2 hours total**

---

## Task 1: Optimize Homepage Performance
**File:** `app/page.js`  
**Estimated time:** 20-30 minutes

Review the homepage code and optimize its performance. Pay attention to how data is being fetched and loaded.

### Success Criteria
- Page loads faster with improved performance
- All data displays correctly
- No console errors or warnings

---

## Task 2: Improve Characters Page Efficiency
**File:** `app/characters/page.js`  
**Estimated time:** 20-30 minutes

The characters page has performance issues with how it handles filtering. Identify and fix the inefficiency.

### Success Criteria
- Filter functionality works correctly
- Page performs better when filtering
- All character data displays properly

---

## Task 3: Reduce Code Duplication
**Files:** `app/users/page.js`, `app/users/[id]/page.js`, `components/`  
**Estimated time:** 20-30 minutes

There is duplicated code across multiple pages. Create reusable components to eliminate this duplication.

### Success Criteria
- Code duplication is reduced
- Components are reusable
- All pages still function correctly

---

## Task 4: Optimize User Detail Page
**File:** `app/users/[id]/page.js`  
**Estimated time:** 15-20 minutes

The user detail page has issues with how it fetches data. Identify and fix these issues.

### Success Criteria
- Page loads more efficiently
- All user information and posts display correctly
- No console errors

---

## Bonus Task (Optional): Clean Up Utilities
**File:** `utils/api.js`  
**Estimated time:** 15-20 minutes

The utilities file has inconsistent code. Review and refactor it following best practices.

### Success Criteria
- Code is clean and consistent
- Functions are reusable
- No duplicate code

---

## How to Approach These Tasks

1. **Read the code carefully** - Understand what each file is doing
2. **Identify the issues** - Look for performance problems, code duplication, and inefficiencies
3. **Refactor incrementally** - Make small changes and test frequently
4. **Follow React best practices** - Use hooks properly, create reusable components, optimize performance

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

**Note**: Focus on code quality and demonstrating your understanding of React best practices, performance optimization, and clean code principles.

---

## Evaluation Criteria

You will be evaluated on:
- ✅ **Code Quality**: Clean, readable code
- ✅ **Problem Solving**: Ability to identify and fix issues
- ✅ **React Best Practices**: Proper use of hooks, components, etc.
- ✅ **Performance**: Optimized rendering and data fetching
- ✅ **Testing**: Verifying your changes work correctly

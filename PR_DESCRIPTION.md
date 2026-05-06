# [Part 2] FoodFacts - Routing, Forms & Async Patterns

## What I built
Extended the FoodFacts app with multi-page navigation, detailed product views, and saved items functionality. Users can now search foods, click into detailed nutrition information, and save their favorite products for later reference.

## Concepts practiced
- React Router v6 for client-side routing
- useParams and useNavigate hooks for URL-based navigation
- Axios HTTP client with comprehensive error handling
- Custom hooks (useFoodSearch) for reusable async logic
- useReducer for complex state management (saved items)
- Form validation with user-facing error messages
- Component lifecycle management with useEffect cleanup
- Modern CSS patterns and responsive design

## New routes
- `/` → HomePage (search functionality)
- `/product/:barcode` → DetailPage (product details)
- `/saved` → SavedPage (saved items list)

## Changes from Part 1
- Migrated from native Fetch API to Axios for better error handling
- Extracted search logic into reusable `useFoodSearch` custom hook
- Converted App.jsx from search component to routing shell
- Added NavBar with active link styling and saved count badge
- Created pages/ directory for route-based components
- Added hooks/ directory for custom React hooks
- Implemented useReducer for saved items state management
- Added form validation to SearchBar component
- Enhanced error handling with network/server error distinction
- Added component lifecycle cleanup to prevent memory leaks

## How to run
```bash
npm install
npm run dev
```

## Screenshots
### Home Page - Search Interface
![Home Page](https://via.placeholder.com/800x600?text=Home+Page+-+Search+Interface)

### Product Detail Page
![Detail Page](https://via.placeholder.com/800x600?text=Product+Detail+Page)

### Saved Items Page
![Saved Page](https://via.placeholder.com/800x600?text=Saved+Items+Page)

## What challenged me most
Understanding the component lifecycle and when to use useEffect cleanup was initially confusing. The pattern of checking `cancelled` flags in async operations to prevent state updates on unmounted components took several iterations to get right. Also, managing the reducer logic for saved items without duplicates required careful state handling.

## Questions
- How would you approach persisting saved items to localStorage?
- What's the best pattern for handling loading states in custom hooks?
- How do you typically structure larger React Router applications?
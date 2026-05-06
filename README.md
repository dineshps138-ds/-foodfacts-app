# 🥗 FoodFacts App

A modern React application for searching and exploring nutrition information using the Open Food Facts API.

## Features

- **Search Foods**: Search for any food item and get nutrition information
- **Detailed Nutrition**: Click on any food card to see full nutritional details
- **Save Favorites**: Save your favorite foods for quick access
- **Responsive Design**: Works great on desktop and mobile devices
- **Fast & Modern**: Built with React 18, Vite, and modern web standards

## Tech Stack

- **Frontend**: React 18 with Hooks
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Styling**: CSS with modern design patterns

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd foodfacts-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── NavBar.jsx      # Navigation component
│   ├── SearchBar.jsx   # Search input with validation
│   ├── FoodCard.jsx    # Individual food item display
│   ├── FoodList.jsx    # List of food cards
│   └── ErrorMessage.jsx # Error display component
├── pages/              # Page-level components
│   ├── HomePage.jsx    # Search page
│   ├── DetailPage.jsx  # Product detail page
│   └── SavedPage.jsx   # Saved items page
├── hooks/              # Custom React hooks
│   └── useFoodSearch.js # API search hook
├── App.jsx             # Main app component with routing
├── main.jsx            # App entry point
└── index.css           # Global styles
```

## API

This app uses the [Open Food Facts API](https://world.openfoodfacts.org/data) to fetch nutrition data.

- **Search Endpoint**: `https://world.openfoodfacts.org/cgi/search.pl`
- **Product Endpoint**: `https://world.openfoodfacts.org/api/v0/product/{barcode}.json`

## Key Concepts Demonstrated

- React Router v6 for client-side routing
- Custom hooks for reusable logic
- useReducer for complex state management
- Axios for HTTP requests with error handling
- Form validation and user feedback
- Component lifecycle and cleanup
- Modern React patterns (hooks, functional components)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

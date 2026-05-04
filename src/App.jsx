import { useState } from 'react'
import SearchBar from './components/SearchBar'
import FoodList from './components/FoodList'

function App() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async (query) => {
    setHasSearched(true)
    setLoading(true)

    try {
      const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(
        query,
      )}&json=1&page_size=10`
      const response = await fetch(url)
      const data = await response.json()
      const products = data.products ?? []
      const filteredProducts = products.filter(
        (product) => product?.product_name?.trim(),
      )
      setResults(filteredProducts)
    } catch (error) {
      console.error('Something went wrong:', error)
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <h1>🥗 FoodFacts</h1>
        <p>Search any food name and see nutrition facts from Open Food Facts.</p>
      </header>

      <SearchBar onSearch={handleSearch} />

      {loading && <p className="status-message">Loading nutrition data…</p>}
      {!loading && !hasSearched && (
        <p className="status-message">
          Search for a food above to see nutrition info.
        </p>
      )}

      {hasSearched && <FoodList products={results} />}
    </div>
  )
}

export default App

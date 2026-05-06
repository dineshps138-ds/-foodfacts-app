import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import FoodList from '../components/FoodList'
import ErrorMessage from '../components/ErrorMessage'
import useFoodSearch from '../hooks/useFoodSearch'

function HomePage() {
  const { results, loading, error, searchFood } = useFoodSearch()

  const handleSearch = async (query) => {
    await searchFood(query)
  }

  return (
    <div className="page">
      <header className="hero">
        <h1>🥗 FoodFacts</h1>
        <p>Search any food name and see nutrition facts from Open Food Facts.</p>
      </header>

      <SearchBar onSearch={handleSearch} />

      {error && <ErrorMessage message={error} />}

      {loading && <p className="status-message">Loading nutrition data…</p>}

      {!loading && results.length === 0 && !error && (
        <p className="status-message">
          Search for a food above to see nutrition info.
        </p>
      )}

      {!loading && results.length > 0 && <FoodList products={results} />}
    </div>
  )
}

export default HomePage
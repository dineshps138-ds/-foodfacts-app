import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

function DetailPage({ saved, dispatch }) {
  const { barcode } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        )
        if (!cancelled) {
          setProduct(response.data.product)
          setLoading(false)
        }
      } catch (err) {
        if (!cancelled) {
          setError('Could not load product details.')
          setLoading(false)
        }
      }
    }

    fetchProduct()

    return () => {
      cancelled = true
    }
  }, [barcode])

  const isSaved = saved.some(p => p.code === barcode)

  const handleSaveToggle = () => {
    if (isSaved) {
      dispatch({ type: 'REMOVE', code: barcode })
    } else {
      dispatch({ type: 'ADD', product: product })
    }
  }

  if (loading) return <p>Loading product details...</p>
  if (error) return <p>{error}</p>
  if (!product) return <p>Product not found.</p>

  const { product_name, brands, nutriments, image_small_url } = product

  return (
    <div className="detail-page">
      <button onClick={() => navigate(-1)}>← Back</button>

      <div className="detail-header">
        {image_small_url && (
          <img src={image_small_url} alt={product_name} />
        )}
        <div>
          <h1>{product_name || 'Unknown product'}</h1>
          <p>{brands || 'Unknown brand'}</p>
        </div>
      </div>

      <div className="nutrition-table">
        <h3>Nutrition per 100g</h3>
        <div className="nutrition-list">
          <div>Energy: {nutriments?.['energy-kcal_100g'] ?? 'N/A'} kcal</div>
          <div>Proteins: {nutriments?.proteins_100g ?? 'N/A'} g</div>
          <div>Carbohydrates: {nutriments?.carbohydrates_100g ?? 'N/A'} g</div>
          <div>Fat: {nutriments?.fat_100g ?? 'N/A'} g</div>
          <div>Sugars: {nutriments?.sugars_100g ?? 'N/A'} g</div>
          <div>Fiber: {nutriments?.fiber_100g ?? 'N/A'} g</div>
        </div>
      </div>

      <button onClick={handleSaveToggle}>
        {isSaved ? '★ Remove from Saved' : '☆ Save to My List'}
      </button>
    </div>
  )
}

export default DetailPage
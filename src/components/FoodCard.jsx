import { useNavigate } from 'react-router-dom'

function FoodCard({ product }) {
  const navigate = useNavigate()
  const { product_name, brands, nutriments, image_small_url, code } = product

  const handleClick = () => {
    navigate(`/product/${code}`)
  }

  return (
    <article className="food-card" onClick={handleClick} style={{ cursor: 'pointer' }}>
      {image_small_url ? (
        <img
          className="food-card-image"
          src={image_small_url}
          alt={product_name || 'Food image'}
        />
      ) : (
        <div className="food-card-image placeholder">No image</div>
      )}

      <div className="food-card-content">
        <h2>{product_name || 'Unknown product'}</h2>
        <p className="food-brand">{brands || 'Unknown brand'}</p>
        <div className="nutrition-grid">
          <div>
            <span>Calories</span>
            <strong>{nutriments?.['energy-kcal_100g'] ?? 'N/A'} kcal</strong>
          </div>
          <div>
            <span>Protein</span>
            <strong>{nutriments?.proteins_100g ?? 'N/A'} g</strong>
          </div>
          <div>
            <span>Carbs</span>
            <strong>{nutriments?.carbohydrates_100g ?? 'N/A'} g</strong>
          </div>
          <div>
            <span>Fat</span>
            <strong>{nutriments?.fat_100g ?? 'N/A'} g</strong>
          </div>
        </div>
      </div>
    </article>
  )
}

export default FoodCard

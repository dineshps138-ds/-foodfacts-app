import FoodCard from './FoodCard'

function FoodList({ products }) {
  if (!products.length) {
    return <p className="empty-state">No results found. Try a different search.</p>
  }

  return (
    <div className="food-list">
      {products.map((product) => (
        <FoodCard key={product.code || product._id || product.product_name} product={product} />
      ))}
    </div>
  )
}

export default FoodList

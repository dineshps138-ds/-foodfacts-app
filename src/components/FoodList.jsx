import Grid from '@mui/material/Grid'
import FoodCard from './FoodCard'
import Typography from '@mui/material/Typography'

function FoodList({ products }) {
  if (!products.length) {
    return (
      <Typography color="text.secondary">
        No results found. Try a different search.
      </Typography>
    )
  }

  return (
    <Grid container spacing={3}>
      {products.map((product) => (
        <Grid item xs={12} sm={6} md={4} key={product.code || product._id || product.product_name}>
          <FoodCard product={product} />
        </Grid>
      ))}
    </Grid>
  )
}

export default FoodList

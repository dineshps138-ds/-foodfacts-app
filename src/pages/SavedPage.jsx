import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import CardActions from '@mui/material/CardActions'
import Button from '@mui/material/Button'
import { removeItem } from '../store/savedSlice'

function SavedPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const savedItems = useSelector((state) => state.saved.items)

  if (savedItems.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          Saved Items
        </Typography>
        <Typography color="text.secondary">
          You haven't saved anything yet. Search for a food and save it from the detail page.
        </Typography>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Saved Items ({savedItems.length})
      </Typography>

      <Grid container spacing={3}>
        {savedItems.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.code}>
            <Card>
              {product.image_small_url && (
                <CardMedia
                  component="img"
                  height="180"
                  image={product.image_small_url}
                  alt={product.product_name}
                  sx={{ objectFit: 'contain', bgcolor: '#f9fafb' }}
                />
              )}
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {product.product_name || 'Unknown product'}
                </Typography>
                <Typography color="text.secondary">
                  {product.brands || 'Unknown brand'}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => navigate(`/product/${product.code}`)}>
                  View Details
                </Button>
                <Button
                  size="small"
                  color="error"
                  onClick={() => dispatch(removeItem(product.code))}
                >
                  Remove
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}

export default SavedPage

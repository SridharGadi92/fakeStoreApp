import { Card, CardContent, Typography, Button } from '@mui/material'

export default function ProductCard({ product, onUpdate, onPatch, onDelete }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">{product.title}</Typography>
        <Typography>${product.price}</Typography>

        <Button onClick={() => onUpdate(product.id)}>PUT</Button>
        <Button onClick={() => onPatch(product.id)}>PATCH</Button>
        <Button color="error" onClick={() => onDelete(product.id)}>
          DELETE
        </Button>
      </CardContent>
    </Card>
  )
}
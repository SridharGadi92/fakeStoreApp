import { useState } from 'react'
import { Container, Grid, Typography } from '@mui/material'
import {
  useGetProductsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  usePatchProductMutation,
  useDeleteProductMutation,
} from '../api/apiSlice'
import Loader from '../components/Loader'
import ProductCard from '../components/ProductCard'
import ProductForm from '../components/ProductForm'
import SnackbarAlert from '../components/SnackbarAlert'

export default function Dashboard() {
  const { data, isLoading, error } = useGetProductsQuery()
  const [createProduct] = useCreateProductMutation()
  const [updateProduct] = useUpdateProductMutation()
  const [patchProduct] = usePatchProductMutation()
  const [deleteProduct] = useDeleteProductMutation()

  const [form, setForm] = useState({})
  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' })

  const showSnack = (msg, severity='success') =>
    setSnack({ open: true, message: msg, severity })

  const handleCreate = async () => {
    try {
      await createProduct({ ...form, description:'demo', image:'https://i.pravatar.cc' }).unwrap()
      showSnack('Created Successfully')
    } catch { showSnack('Create Failed','error') }
  }

  if (isLoading) return <Loader />
  if (error) return <Typography>Error loading products</Typography>

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">Dashboard</Typography>

      <ProductForm form={form} setForm={setForm} onSubmit={handleCreate} />

      <Grid container spacing={3} sx={{ mt: 3 }}>
        {data?.map((product) => (
          <Grid item xs={12} md={4} key={product.id}>
            <ProductCard
              product={product}
              onUpdate={(id) => updateProduct({ id, ...form })}
              onPatch={(id) => patchProduct({ id, title: form.title })}
              onDelete={(id) => deleteProduct(id)}
            />
          </Grid>
        ))}
      </Grid>

      <SnackbarAlert
        open={snack.open}
        message={snack.message}
        severity={snack.severity}
        onClose={() => setSnack({ ...snack, open: false })}
      />
    </Container>
  )
}
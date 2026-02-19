import { TextField, Button, Grid } from '@mui/material'

export default function ProductForm({ form, setForm, onSubmit }) {
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={4}>
        <TextField fullWidth label="Title" name="title" onChange={handleChange} />
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField fullWidth label="Price" name="price" type="number" onChange={handleChange} />
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField fullWidth label="Category" name="category" onChange={handleChange} />
      </Grid>
      <Grid item xs={12}>
        <Button variant="contained" onClick={onSubmit}>
          Submit
        </Button>
      </Grid>
    </Grid>
  )
}
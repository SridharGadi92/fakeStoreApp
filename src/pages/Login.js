import { useState } from 'react'
import { useLoginMutation } from '../api/apiSlice'
import { useDispatch } from 'react-redux'
import { setCredentials } from '../redux/authSlice'
import { useNavigate } from 'react-router-dom'
import { Container, TextField, Button, Typography } from '@mui/material'

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [login] = useLoginMutation()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogin = async () => {
    try {
      const res = await login(form).unwrap()
      dispatch(setCredentials(res.token))
      navigate('/dashboard')
    } catch {
      alert('Invalid Credentials')
    }
  }

  return (
    <Container sx={{ mt: 10 }}>
      <Typography variant="h4">Login</Typography>
      <TextField
        fullWidth
        label="Username"
        sx={{ mt: 2 }}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
      />
      <TextField
        fullWidth
        type="password"
        label="Password"
        sx={{ mt: 2 }}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <Button variant="contained" sx={{ mt: 2 }} onClick={handleLogin}>
        Login
      </Button>
    </Container>
  )
}
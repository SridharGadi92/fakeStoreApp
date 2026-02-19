import { Snackbar, Alert } from '@mui/material'

export default function SnackbarAlert({ open, message, severity, onClose }) {
  return (
    <Snackbar open={open} autoHideDuration={3000} onClose={onClose}>
      <Alert severity={severity}>{message}</Alert>
    </Snackbar>
  )
}
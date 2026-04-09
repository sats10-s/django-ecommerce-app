import { Alert, Snackbar } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { hideToast } from '../../features/ui/uiSlice'

function ToastHost() {
  const dispatch = useAppDispatch()
  const toast = useAppSelector((state) => state.ui.toast)

  return (
    <Snackbar open={toast.open} autoHideDuration={2800} onClose={() => dispatch(hideToast())}>
      <Alert severity={toast.severity} variant="filled" onClose={() => dispatch(hideToast())}>
        {toast.message}
      </Alert>
    </Snackbar>
  )
}

export default ToastHost

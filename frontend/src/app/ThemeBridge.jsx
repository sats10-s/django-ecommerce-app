import { useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { CssBaseline, ThemeProvider } from '@mui/material'
import App from '../App'
import { useAppSelector } from './hooks'
import { buildMuiTheme } from '../lib/theme'

function ThemeBridge() {
  const mode = useAppSelector((state) => state.ui.theme)
  const theme = buildMuiTheme(mode)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', mode === 'dark')
  }, [mode])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default ThemeBridge

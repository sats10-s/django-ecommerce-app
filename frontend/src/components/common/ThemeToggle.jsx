import { IconButton, Tooltip } from '@mui/material'
import { MoonStar, SunMedium } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { setTheme } from '../../features/ui/uiSlice'

function ThemeToggle() {
  const dispatch = useAppDispatch()
  const theme = useAppSelector((state) => state.ui.theme)

  return (
    <Tooltip title={theme === 'light' ? 'Dark mode' : 'Light mode'}>
      <IconButton
        onClick={() => dispatch(setTheme(theme === 'light' ? 'dark' : 'light'))}
        sx={{ color: 'text.primary' }}
      >
        {theme === 'light' ? <MoonStar size={18} /> : <SunMedium size={18} />}
      </IconButton>
    </Tooltip>
  )
}

export default ThemeToggle

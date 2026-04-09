import { alpha, createTheme } from '@mui/material/styles'

export function buildMuiTheme(mode) {
  const isDark = mode === 'dark'
  const surface = isDark ? '#101827' : '#ffffff'
  const subtleSurface = isDark ? '#182233' : '#f8fbff'
  const border = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.12)'
  const primaryText = isDark ? '#f8fafc' : '#0f172a'
  const secondaryText = isDark ? '#cbd5e1' : '#475569'

  return createTheme({
    palette: {
      mode,
      primary: { main: '#2874f0' },
      secondary: { main: '#00c2a8' },
      background: {
        default: isDark ? '#07111f' : '#f4f7fb',
        paper: surface,
      },
      text: {
        primary: primaryText,
        secondary: secondaryText,
      },
    },
    shape: { borderRadius: 18 },
    typography: {
      fontFamily: 'Inter, Helvetica Neue, Arial, sans-serif',
      h1: { fontFamily: 'Poppins, Inter, sans-serif', fontWeight: 600 },
      h2: { fontFamily: 'Poppins, Inter, sans-serif', fontWeight: 600 },
      h3: { fontFamily: 'Poppins, Inter, sans-serif', fontWeight: 600 },
    },
    components: {
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: subtleSurface,
            color: primaryText,
            borderRadius: 18,
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: border,
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: alpha('#2874f0', 0.5),
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#2874f0',
              borderWidth: 1.5,
            },
            '& .MuiSelect-select': {
              color: primaryText,
            },
          },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            color: secondaryText,
            '&.Mui-focused': {
              color: '#2874f0',
            },
          },
        },
      },
      MuiSlider: {
        styleOverrides: {
          root: {
            color: '#2874f0',
          },
          thumb: {
            boxShadow: '0 0 0 6px rgba(40,116,240,0.14)',
          },
          valueLabel: {
            backgroundColor: '#2874f0',
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            backgroundColor: surface,
            color: primaryText,
            border: `1px solid ${border}`,
            marginTop: 6,
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            color: primaryText,
            '&.Mui-selected': {
              backgroundColor: alpha('#2874f0', 0.12),
            },
          },
        },
      },
    },
  })
}

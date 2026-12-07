import { createTheme, responsiveFontSizes } from "@mui/material";

declare module '@mui/material/styles' {
    interface TypeBackground {
        surface: string;
    }
}

const theme = createTheme({
    palette: {
        primary: {
            main: '#1e3885',
            light: '#e8edf9',
        },
        text: {
            primary: '#141a2b',
            secondary: '#4b5470',
        },
        background: {
            default: '#ffffff',
            paper: '#ffffff',
            surface: '#f5f7fb',
        },
        divider: '#e3e8f2',
    },
    typography: {
        fontFamily: '"Manrope", sans-serif',
        h1: {
            fontSize: '3rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
        },
        h2: {
            fontSize: '2rem',
            fontWeight: 800,
            letterSpacing: '-0.01em',
        },
        h3: {
            fontSize: '1.25rem',
            fontWeight: 700,
        },
        body1: {
            lineHeight: 1.6,
        },
        button: {
            textTransform: 'none',
            fontWeight: 600,
        },
    },
    shape: {
        borderRadius: 6,
    },
});

export default responsiveFontSizes(theme);

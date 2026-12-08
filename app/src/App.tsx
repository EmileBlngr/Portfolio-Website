import { CssBaseline, ThemeProvider } from '@mui/material';
import theme from './styles/theme.ts';
import LanguageProvider from './lang/LanguageProvider.tsx';
import Home from './screens/Home.tsx';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LanguageProvider>
        <Home />
      </LanguageProvider>
    </ThemeProvider>
  );
}
export default App;

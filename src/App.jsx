import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Hero from './components/Sections/Hero';
import ValueProps from './components/Sections/ValueProps';
import HowItWorks from './components/Sections/HowItWorks';
import SocialProof from './components/Sections/SocialProof';
import UseCases from './components/Sections/UseCases';
import Features from './components/Sections/Features';
import Pricing from './components/Sections/Pricing';
import FAQ from './components/Sections/FAQ';

// Create Material-UI theme that works with our brand colors
const theme = createTheme({
  palette: {
    primary: {
      main: '#9333ea', // brand-600
      light: '#c084fc', // brand-400
      dark: '#7c3aed', // brand-700
    },
    secondary: {
      main: '#64748b', // slate-500
      light: '#94a3b8', // slate-400
      dark: '#475569', // slate-600
    },
    background: {
      default: '#f8fafc', // slate-50
      paper: '#ffffff',
    },
    text: {
      primary: '#0f172a', // slate-900
      secondary: '#64748b', // slate-500
    },
  },
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
    h1: {
      fontWeight: 700,
      letterSpacing: '-0.025em',
    },
    h2: {
      fontWeight: 700,
      letterSpacing: '-0.025em',
    },
    h3: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: '12px',
          fontWeight: 600,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="min-h-screen bg-gradient-background">
        <Header />
        <main>
          <Hero />
          <ValueProps />
          <HowItWorks />
          <SocialProof />
          <UseCases />
          <Features />
          <Pricing />
          <FAQ />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
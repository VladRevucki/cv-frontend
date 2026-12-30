import { ThemeProvider } from './shared/lib';
import { LanguageProvider } from './shared/lib';
import { ToastProvider } from './shared/ui';
import { AmbientBackground } from './widgets/ambient';
import { Header } from './widgets/header';
import { Footer } from './widgets/footer';
import { HomePage } from './pages/home';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ToastProvider>
          <AmbientBackground />
          <Header />
          <HomePage />
          <Footer />
        </ToastProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { useAuth } from './context/AuthContextType.tsx';
import LoginPage from './page/LoginPage.tsx';
import { AuthProvider } from './provider/AuthProvider.tsx';
import LoadingScreen from './page/LoadingPage.tsx';


const AppWrapper = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return user ? <App /> : <LoginPage />;
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <AppWrapper />
    </AuthProvider>
  </StrictMode>,
)

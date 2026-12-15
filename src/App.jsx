import { BrowserRouter } from 'react-router-dom';
import { SmoothScroll } from './components/layout/SmoothScroll.jsx';
import { IntroProvider } from './components/intro/IntroProvider.jsx';
import { AppRoutes } from './routes.jsx';

export default function App() {
  return (
    <SmoothScroll>
      <BrowserRouter>
        <IntroProvider>
          <AppRoutes />
        </IntroProvider>
      </BrowserRouter>
    </SmoothScroll>
  );
}

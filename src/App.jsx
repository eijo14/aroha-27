import { BrowserRouter } from 'react-router-dom';
import { SmoothScroll } from './components/layout/SmoothScroll.jsx';
import { AppRoutes } from './routes.jsx';

export default function App() {
  return (
    <SmoothScroll>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </SmoothScroll>
  );
}

import { createBrowserRouter } from 'react-router';
import ActivatedPage from './components/ActivatedPage';
import Layout from './components/Layout';
import PromoPage from './components/PromoPage';

export default createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: PromoPage },
      { path: 'promo', Component: PromoPage },
      { path: 'activated', Component: ActivatedPage },
    ],
  },
]);

import { createBrowserRouter } from 'react-router';
import { Home } from './pages/Home';
import { Blog } from './pages/Blog';
import { About } from './pages/About';
import { Layout } from './Layout';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'blog', Component: Blog },
      { path: 'about', Component: About },
      { path: '*', Component: Home },
    ],
  },
]);

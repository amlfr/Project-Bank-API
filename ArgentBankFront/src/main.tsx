import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import {
    createBrowserRouter,
    RouterProvider,
} from 'react-router-dom';
import LoginPage from './routes/login/login';
//import ErrorPage from './routes/error/error';
import BaseLayout from './layout/BaseLayout/BaseLayout';
import UserPage from './routes/user/user';
import HomePage from './routes/home/home';

const router = createBrowserRouter([
    {
        Component: BaseLayout,
        children: [
          { index: true, Component: HomePage },
          { path: "login", Component: LoginPage },
          { path: "profile", Component: null },
        ],
      },
]);

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>,
);

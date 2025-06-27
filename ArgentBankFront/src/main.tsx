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
import { Provider } from 'react-redux';
import { store } from './services/redux/store';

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
         <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
    </StrictMode>,
);



//run backend dns docker use npm run dev:server docker run -d --name mongodb -p 27017:27017 mongo
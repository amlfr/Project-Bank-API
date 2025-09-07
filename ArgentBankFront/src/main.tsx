import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "./routes/login/login";
import BaseLayout from "./layout/BaseLayout/BaseLayout";
import UserPage from "./routes/user/user";
import HomePage from "./routes/home/home";
import { Provider } from "react-redux";
import { store } from "./services/redux/store";

const router = createBrowserRouter([
  {
    Component: BaseLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "login", Component: LoginPage },
      { path: "user", Component: UserPage },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);

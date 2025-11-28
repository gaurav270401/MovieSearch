import { createBrowserRouter } from "react-router-dom";
import App from "../../App.jsx"
import HomePage from "../../HomePage/view/Homepage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    children: [
      {
        index: true,
        element: <HomePage/>,
        handle: { background: "#f5f7fa", showBanner: true },
      }
    ],
  },
]);

export default router;

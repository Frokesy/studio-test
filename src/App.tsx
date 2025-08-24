import { AnimatePresence } from "framer-motion";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Resources from "./pages/resources";

const App = () => {
  const router = createBrowserRouter([{ path: "/", element: <Resources /> }]);

  return (
    <AnimatePresence mode="wait">
      <RouterProvider router={router} />
    </AnimatePresence>
  );
};

export default App;

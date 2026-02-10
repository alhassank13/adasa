import { RouterProvider } from "react-router-dom";
import router from "./Routes/Router";


function App() {
  // Routing consests of a triangle of 3 components
  // 1. Routes
  // 2. Connect Routes App
  // 3. Navigation

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;

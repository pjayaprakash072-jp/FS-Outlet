
import { BrowserRouter } from "react-router-dom";

import AppRoutes from "./routes/AppRoutes";

import { ManagerAuthProvider } from "./context/ManagerContext";


const App = () => {
  return (
    <BrowserRouter>
      <ManagerAuthProvider>
        <AppRoutes />
      </ManagerAuthProvider>
    </BrowserRouter>
  );
};

export default App;

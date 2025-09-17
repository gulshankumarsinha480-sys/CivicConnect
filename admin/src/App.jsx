// src/App.jsx
import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import AdminProvider from "./context/AdminContext";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <Router>
      <AdminProvider>
        <AppRoutes />
        {/* Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            className: "",
            duration: 3000,
            style: {
              background: "#333",
              color: "#fff",
            },
          }}
        />
      </AdminProvider>
    </Router>
  );
}

export default App;

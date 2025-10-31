import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./Context/createContext";
import { Toaster } from "sonner";

// --- استدعاء الهياكل (Layouts) والحراس (Guards) ---
import Layout from "./components/Layout";
import AdminRoute from "./components/AdminRoute/AdminRoute";

import Dashboard from "./components/Dashboard/Dashboard";

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          {/* --- المخطط الأول: الصفحات العامة (التي لها هيدر وفوتر) --- */}
          <Route path="/*" element={<Layout />} />

          {/* --- المخطط الثاني: الداش بورد (المستقل تمامًا) --- */}
          <Route element={<AdminRoute />}>
            <Route path="/dashboard/*" element={<Dashboard />} />
          </Route>
        </Routes>
        <Toaster richColors position="top-right" />
      </Router>
    </CartProvider>
  );
}

export default App;

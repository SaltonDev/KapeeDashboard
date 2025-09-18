// App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LayoutAdmin from "./AdminLayout/LayoutAdmin";

function App() {
  return (
    <Router>
      <Routes>
        {/* Admin Dashboard (default) */}
        <Route path="/*" element={<LayoutAdmin />} />
      </Routes>
    </Router>
  );
}

export default App;
      
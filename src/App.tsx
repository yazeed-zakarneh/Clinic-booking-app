import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<h1>Login</h1>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/doctors" element={<h1>Doctors</h1>} />
        <Route path="/appointments" element={<h1>Appointments</h1>} />
        <Route path="/profile" element={<h1>Profile</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
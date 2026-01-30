import { Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import { UserData } from "./context/UserContext";

function App() {
  const { isAuth, loading } = UserData();

  if (loading) return null;

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/profile" />} />

      <Route
        path="/register"
        element={isAuth ? <Navigate to="/profile" /> : <Register />}
      />
      <Route
        path="/login"
        element={isAuth ? <Navigate to="/profile" /> : <Login />}
      />
      <Route
        path="/profile"
        element={isAuth ? <Profile /> : <Navigate to="/register" />}
      />
    </Routes>
  );
}

export default App;

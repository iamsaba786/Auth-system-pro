import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  async function fetchUser() {
    try {
      const { data } = await axios.get("/api/auth/me", {
        withCredentials: true,
      });
      setUser(data.user);
      setIsAuth(true);
      setLoading(false);
    } catch (error) {
      setIsAuth(false);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);

  // Register Function
  async function registerUser(name, email, password) {
    try {
      const { data } = await axios.post(
        "/api/auth/register",
        {
          name,
          email,
          password,
        },
        {
          withCredentials: true,
        },
      );

      setUser(data.user);
      setIsAuth(true);
      alert("Registration Successful!");
      navigate("/profile");
    } catch (error) {
      alert(error.response?.data?.message || "Error occurred");
    }
  }

  // Login Function
  async function loginUser(email, password) {
    try {
      const { data } = await axios.post(
        "/api/auth/login",
        { email, password },
        {
          withCredentials: true,
        },
      );

      setUser(data.user);
      setIsAuth(true);
      navigate("/profile");
    } catch (error) {
      alert(error.response?.data?.message || "Error occurred");
    }
  }
  // Logout Function
  async function logoutUser() {
    try {
      const { data } = await axios.get("/api/auth/logout");

      setUser(null);
      setIsAuth(false);
      alert(data.message);
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Logout failed");
    }
  }

  // Update Profile Function
  async function updateProfile(name, file) {
    try {
      const formData = new FormData();
      formData.append("name", name);
      if (file) formData.append("profilePic", file);

      const { data } = await axios.post("/api/auth/update", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      setUser(data.user);
      alert(data.message);
    } catch (error) {
      alert(error.response?.data?.message || "Update failed");
    }
  }

  return (
    <UserContext.Provider
      value={{
        user,
        isAuth,
        loading,
        registerUser,
        loginUser,
        logoutUser,
        updateProfile,
      }}
    >
      {loading ? (
        <p className="text-white text-center mt-10">Loading...</p>
      ) : (
        children
      )}
    </UserContext.Provider>
  );
};

export const UserData = () => useContext(UserContext);

import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in (from localStorage)
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token) {
          const userData = JSON.parse(localStorage.getItem("user") || "{}");
          setUser(userData);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);

      // Mock login - sẽ thành công với bất kỳ email/password nào
      const mockUser = {
        id: 1,
        name: "Nguyễn Văn A",
        email: email,
        role: "user",
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
          "Nguyễn Văn A"
        )}&background=4F46E5&color=fff`,
        plan: "Premium",
        company: "ABC Marketing",
      };

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Save to localStorage
      localStorage.setItem("token", "mock-jwt-token-123");
      localStorage.setItem("user", JSON.stringify(mockUser));

      setUser(mockUser);
      setIsAuthenticated(true);

      return { success: true, user: mockUser };
    } catch (error) {
      console.error("Login failed:", error);
      return { success: false, error: "Đăng nhập thất bại" };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    try {
      setLoading(true);

      // Mock register - sẽ thành công với bất kỳ thông tin nào
      const mockUser = {
        id: Date.now(),
        name: name,
        email: email,
        role: "user",
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
          name
        )}&background=4F46E5&color=fff`,
        plan: "Free",
        company: "Startup Company",
      };

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Save to localStorage
      localStorage.setItem("token", "mock-jwt-token-456");
      localStorage.setItem("user", JSON.stringify(mockUser));

      setUser(mockUser);
      setIsAuthenticated(true);

      return { success: true, user: mockUser };
    } catch (error) {
      console.error("Registration failed:", error);
      return { success: false, error: "Đăng ký thất bại" };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setIsAuthenticated(false);
  };

  const switchRole = (newRole) => {
    if (user) {
      const updatedUser = { ...user, role: newRole };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
    }
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    switchRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export { AuthContext };

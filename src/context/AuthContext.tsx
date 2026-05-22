import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface User {
  _id: string;
  username: string;
  email: string;
  fullName: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

interface AuthContextType {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  isLoggedIn: boolean;
  login: (emailOrUsername: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (username: string, email: string, password: string, fullName: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_BASE_URL = "https://api.freeapi.app/api/v1";
const TOKEN_KEY = "@auth_token";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Load token on mount
  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        const storedToken = await AsyncStorage.getItem(TOKEN_KEY);
        if (storedToken) {
          setToken(storedToken);
          // Fetch current user details with this token
          await fetchUserProfile(storedToken);
        } else {
          setIsLoading(false);
        }
      } catch (e) {
        console.warn("Failed to load auth token:", e);
        setIsLoading(false);
      }
    };

    bootstrapAsync();
  }, []);

  const fetchUserProfile = async (authToken: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/current-user`, {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      });

      const json = await response.json();
      if (response.ok && json.success) {
        setUser(json.data);
      } else {
        // Token might have expired or be invalid
        console.warn("Session invalid, clearing credentials.");
        await performCleanLogout();
      }
    } catch (e) {
      console.warn("Failed to fetch user profile:", e);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshProfile = async () => {
    if (token) {
      await fetchUserProfile(token);
    }
  };

  const performCleanLogout = async () => {
    try {
      await AsyncStorage.removeItem(TOKEN_KEY);
    } catch (e) {
      console.warn("Failed to clear AsyncStorage token:", e);
    }
    setToken(null);
    setUser(null);
  };

  const register = async (
    username: string,
    email: string,
    password: string,
    fullName: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          username,
          email,
          password,
          fullName,
        }),
      });

      const json = await response.json();
      if (response.ok && json.success) {
        return { success: true };
      } else {
        return {
          success: false,
          error: json.message || "Registration failed. Please try again.",
        };
      }
    } catch (e) {
      console.error("Registration request error:", e);
      return {
        success: false,
        error: "Network error. Please check your connection and try again.",
      };
    }
  };

  const login = async (
    emailOrUsername: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      // FreeAPI accepts email or username, we'll construct the payload dynamically
      const isEmail = emailOrUsername.includes("@");
      const payload: Record<string, string> = {
        password,
      };

      if (isEmail) {
        payload.email = emailOrUsername;
      } else {
        payload.username = emailOrUsername;
      }

      const response = await fetch(`${API_BASE_URL}/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const json = await response.json();
      if (response.ok && json.success) {
        const { accessToken, user: loggedUser } = json.data;
        
        await AsyncStorage.setItem(TOKEN_KEY, accessToken);
        setToken(accessToken);
        setUser(loggedUser);
        
        return { success: true };
      } else {
        return {
          success: false,
          error: json.message || "Invalid credentials. Please try again.",
        };
      }
    } catch (e) {
      console.error("Login request error:", e);
      return {
        success: false,
        error: "Network error. Please check your connection and try again.",
      };
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      if (token) {
        // Call the FreeAPI logout endpoint (best-effort basis)
        await fetch(`${API_BASE_URL}/users/logout`, {
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } catch (e) {
      console.warn("FreeAPI logout request failed:", e);
    } finally {
      await performCleanLogout();
      setIsLoading(false);
    }
  };

  const isLoggedIn = !!token && !!user;

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isLoading,
        isLoggedIn,
        login,
        register,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

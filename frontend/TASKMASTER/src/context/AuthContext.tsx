
import {
  createContext,
  useContext,
  useState,
  useCallback,
} from "react";

import type { ReactNode } from "react";

import * as SecureStore from "expo-secure-store";
import API_BASE_URL from "@/services/api";

// 1. Authentication states
type AuthStatus =
  | "loading"
  | "authenticated"
  | "unauthenticated"
  | "error";

// 2. Define context properties
interface AuthContextType {
  status: AuthStatus;
  checkAuth: () => Promise<boolean>;
}

// 3. Create context
const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

// 4. Create AuthProvider
export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [status, setStatus] = useState<AuthStatus>("loading");

  // 5. Verify saved authentication token
  const checkAuth = useCallback(async (): Promise<boolean> => {
    try {
      const accessToken = await SecureStore.getItemAsync(
        "access_token"
      );

      // No saved token
      if (!accessToken) {
        setStatus("unauthenticated");
        return false;
      }

      // Verify token with backend
      const response = await fetch(
        `${API_BASE_URL}/auth/me`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      // Invalid or expired token
      if (response.status === 401) {
        await SecureStore.deleteItemAsync("access_token");
        await SecureStore.deleteItemAsync("refresh_token");

        setStatus("unauthenticated");
        return false;
      }

      if (!response.ok) {
        throw new Error("Unable to verify authentication");
      }

      // Token is valid
      setStatus("authenticated");
      return true;

    } catch (error) {
      console.log("Authentication error:", error);

      setStatus("error");
      return false;
    }
  }, []);

  // 6. Provide authentication information
  return (
    <AuthContext.Provider
      value={{
        status,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// 7. Custom hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}

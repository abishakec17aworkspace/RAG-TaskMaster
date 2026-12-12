
import {
  createContext,
  useContext,
  useState,
  useCallback,
} from "react";

import type { ReactNode } from "react";

import * as SecureStore from "expo-secure-store";
import API_BASE_URL from "@/services/api";

type AuthStatus =
  | "loading"
  | "authenticated"
  | "unauthenticated"
  | "error";

interface AuthContextType {
  status: AuthStatus;
  checkAuth: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [status, setStatus] = useState<AuthStatus>("loading");

  const checkAuth = useCallback(async (): Promise<boolean> => {
    try {
      const accessToken = await SecureStore.getItemAsync(
        "access_token"
      );

      if (!accessToken) {
        setStatus("unauthenticated");
        return false;
      }

      const response = await fetch(
        `${API_BASE_URL}/auth/me`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: "application/json",
          },
        }
      );

      // Read response safely
      const responseText = await response.text();

      let result: any = {};

      try {
        result = responseText
          ? JSON.parse(responseText)
          : {};
      } catch {
        result = {
          detail: responseText,
        };
      }

      console.log("AUTH VERIFICATION STATUS:", response.status);
      console.log("AUTH VERIFICATION RESPONSE:", result);

      // Only clear tokens when authentication is rejected
      if (response.status === 401) {
        await SecureStore.deleteItemAsync("access_token");
        await SecureStore.deleteItemAsync("refresh_token");

        setStatus("unauthenticated");
        return false;
      }

      // Other backend errors should not automatically
      // delete the saved session.
      if (!response.ok) {
        throw new Error(
          result.detail ||
          `Authentication verification failed: ${response.status}`
        );
      }

      setStatus("authenticated");
      return true;

    } catch (error) {
      console.log("Authentication error:", error);

      setStatus("error");
      return false;
    }
  }, []);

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

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}

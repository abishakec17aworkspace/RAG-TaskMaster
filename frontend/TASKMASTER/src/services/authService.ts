
import API_BASE_URL from "./api";

// Response types
export interface AuthResponse {
  message: string;
  user: {
    id: string;
    email: string;
  };
  access_token: string | null;
  refresh_token: string | null;
  requires_email_confirmation?: boolean;
}

// Login API
export const loginUser = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.detail || "Login failed. Please try again."
    );
  }

  return result;
};

// Signup API
export const signupUser = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.detail || "Registration failed. Please try again."
    );
  }

  return result;
};

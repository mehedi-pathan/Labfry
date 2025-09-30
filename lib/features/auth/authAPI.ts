import Cookies from "js-cookie"
import { AppError, ERROR_CODES, HTTP_STATUS } from "@/lib/utils/error-handler"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

class AuthAPI {
  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`
    const token = Cookies.get("token")

    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      credentials: "include",
      ...options,
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()

      if (!response.ok) {
        const statusCode = response.status;
        const errorCode = data.code || ERROR_CODES.SERVER_ERROR;
        
        // Handle specific error cases
        if (statusCode === HTTP_STATUS.UNAUTHORIZED) {
          // Clear auth state on 401
          Cookies.remove("token");
          if (typeof window !== 'undefined') {
            localStorage.removeItem('auth');
          }
        }

        throw new AppError(
          data.message || "Request failed",
          errorCode,
          statusCode,
          data
        );
      }

      // Store token if provided
      if (data.token) {
        Cookies.set("token", data.token, {
          expires: 7, // 7 days
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
        })
      }

      return data
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      
      // Handle network errors
      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        throw new AppError(
          'Unable to connect to server. Please check your internet connection.',
          ERROR_CODES.NETWORK_ERROR
        );
      }

      throw new AppError(
        'An unexpected error occurred',
        ERROR_CODES.SERVER_ERROR
      );
    }
  }

  async login(credentials: { email: string; password: string; rememberMe?: boolean }) {
    const response = await this.request("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
    
    // Store token in cookie if received
    if (response.token) {
      Cookies.set('token', response.token);
    }
    
    return response;
  }

  async register(userData: {
    firstName: string
    lastName: string
    email: string
    password: string
    role: "customer" | "service_provider"
  }) {
    const response = await this.request("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    })

    // Store token in cookie if received
    if (response.token) {
      Cookies.set("token", response.token)
    }

    return response
  }

  async verifyEmail(data: { email: string; code: string }) {
    return this.request("/auth/verify-email", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async getCurrentUser() {
    return this.request("/auth/me")
  }

  async logout() {
    Cookies.remove("token")
    return this.request("/auth/logout", {
      method: "POST",
    })
  }

  async forgotPassword(email: string) {
    return this.request("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
    })
  }

  async resetPassword(data: { token: string; password: string }) {
    return this.request("/auth/reset-password", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async resendVerificationCode(email: string) {
    return this.request("/auth/resend-verification", {
      method: "POST",
      body: JSON.stringify({ email }),
    })
  }
}

export const authAPI = new AuthAPI()

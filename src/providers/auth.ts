import type { AuthProvider } from "@refinedev/core";
import { User, SignUpPayload, UserRole } from "@/types";
import { authClient } from "@/lib/auth-client";

export const authProvider: AuthProvider = {
  register: async ({
    email,
    password,
    name,
    role,
    image,
    imageCldPubId,
  }: SignUpPayload) => {
    try {
      const { data, error } = await authClient.signUp.email({
        name,
        email,
        password,
        image,
        role,
        imageCldPubId,
      });

      if (error || !data) {
        return {
          success: false,
          error: {
            name: "Registration failed",
            message:
              error?.message || "Unable to create account. Please try again.",
          },
        };
      }

      const user: User = {
        ...(data.user as User),
        role: (data.user as User)?.role ?? role ?? UserRole.STUDENT,
      };

      localStorage.setItem("user", JSON.stringify(user));
      if (data.sessionToken) {
        localStorage.setItem("sessionToken", data.sessionToken);
      }

      window.location.replace("/");
      return { success: true, redirectTo: "/" };
    } catch {
      return {
        success: false,
        error: {
          name: "Registration failed",
          message: "Unable to create account. Please try again.",
        },
      };
    }
  },

  login: async ({ email, password }) => {
    try {
      const { data, error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error || !data?.user) {
        return {
          success: false,
          error: {
            name: "Login failed",
            message: error?.message || "Please try again later.",
          },
        };
      }

      const user: User = data.user as User;
      localStorage.setItem("user", JSON.stringify(user));
      if (data.sessionToken) {
        localStorage.setItem("sessionToken", data.sessionToken);
      }

      window.location.replace("/");
      return { success: true, redirectTo: "/" };
    } catch {
      return {
        success: false,
        error: {
          name: "Login failed",
          message: "Please try again later.",
        },
      };
    }
  },

  logout: async () => {
    await authClient.signOut();
    localStorage.removeItem("user");
    localStorage.removeItem("sessionToken");
    window.location.replace("/login");
    return { success: true, redirectTo: "/login" };
  },

  onError: async (error) => {
    if (error.response?.status === 401) {
      return { logout: true };
    }
    return { error };
  },

  check: async () => {
    const user = localStorage.getItem("user");
    if (user) {
      return { authenticated: true };
    }
    return {
      authenticated: false,
      logout: true,
      redirectTo: "/login",
      error: {
        name: "Unauthorized",
        message: "Check failed",
      },
    };
  },

  getPermissions: async () => {
    const raw = localStorage.getItem("user");
    if (!raw) return null;
    const user: User = JSON.parse(raw);
    return { role: user.role };
  },

  getIdentity: async () => {
    const raw = localStorage.getItem("user");
    if (!raw) return null;
    const user: User = JSON.parse(raw);
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
      role: user.role,
      imageCldPubId: user.imageCldPubId,
    };
  },
};

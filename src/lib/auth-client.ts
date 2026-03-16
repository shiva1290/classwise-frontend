import { BACKEND_BASE_URL } from "../constants";

type AuthError = { message: string };

type SignUpArgs = {
  name: string;
  email: string;
  password: string;
  role: string;
  image?: string;
  imageCldPubId?: string;
};

type SignInArgs = {
  email: string;
  password: string;
};

async function postJson(path: string, body: unknown) {
  const response = await fetch(`${BACKEND_BASE_URL}auth/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });

  const json = await response.json().catch(() => ({}));
  return { ok: response.ok, json };
}

export const authClient = {
  signUp: {
    email: async (args: SignUpArgs) => {
      const { ok, json } = await postJson("sign-up/email", {
        name: args.name,
        email: args.email,
        password: args.password,
        role: args.role,
        image: args.image,
        imageCldPubId: args.imageCldPubId,
      });

      if (!ok) {
        const error: AuthError = {
          message: json?.error?.message ?? "Sign up failed",
        };
        return { data: null, error };
      }

      return {
        data: {
          user: json.user,
          sessionToken: json.session?.token as string | undefined,
        },
        error: null,
      };
    },
  },

  signIn: {
    email: async (args: SignInArgs) => {
      const { ok, json } = await postJson("sign-in/email", {
        email: args.email,
        password: args.password,
      });

      if (!ok) {
        const error: AuthError = {
          message: json?.error?.message ?? "Login failed",
        };
        return { data: null, error };
      }

      return {
        data: {
          user: json.user,
          sessionToken: json.session?.token as string | undefined,
        },
        error: null,
      };
    },
  },

  signOut: async () => {
    try {
      await fetch(`${BACKEND_BASE_URL}auth/sign-out`, {
        method: "POST",
        credentials: "include",
      });
    } catch {
      // Best-effort: clear local state even if backend call fails
    }
    return { error: null as AuthError | null };
  },

  getSession: async () => {
    try {
      const token = localStorage.getItem("sessionToken");
      const headers: Record<string, string> = {};
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
      const response = await fetch(`${BACKEND_BASE_URL}auth/get-session`, {
        credentials: "include",
        headers,
      });
      const json = await response.json().catch(() => ({}));
      if (json.user) {
        return { user: json.user, session: json.session };
      }
    } catch {
      // Session check failed, treat as unauthenticated
    }
    return null;
  },
};

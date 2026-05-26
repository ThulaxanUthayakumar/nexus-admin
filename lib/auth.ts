import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

// Demo users (replace with real DB lookup)
const DEMO_USERS = [
  { id: "1", name: "John Doe",   email: "admin@nexus.io",   password: "admin123",   role: "Admin" },
  { id: "2", name: "Jane Smith", email: "manager@nexus.io", password: "manager123", role: "Manager" },
];

export const { auth, signIn, signOut, handlers } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email:    { label: "Email",    type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = DEMO_USERS.find(
          (u) => u.email === parsed.data.email && u.password === parsed.data.password
        );
        if (!user) return null;

        return { id: user.id, name: user.name, email: user.email, role: user.role };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) token.role = (user as { role?: string }).role;
      return token;
    },
    session({ session, token }) {
      if (token.role) (session.user as { role?: unknown }).role = token.role;
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  session: { strategy: "jwt" },
});

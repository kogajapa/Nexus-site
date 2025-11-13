import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'

// Dados de admin hardcoded (em produção, use banco de dados)
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: '$2b$12$Tqd3TvW83OfTDnmCZ6RruOWhtmO9QOTseM486sxNODAu99Fy3n6dK', // senha: admin123
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null
        }

        if (credentials.username === ADMIN_CREDENTIALS.username) {
          const isPasswordValid = await bcrypt.compare(
            credentials.password,
            ADMIN_CREDENTIALS.password
          )

          if (isPasswordValid) {
            return {
              id: '1',
              name: 'Admin',
              email: 'admin@lumiti.com',
              role: 'admin',
            }
          }
        }

        return null
      },
    }),
  ],
  pages: {
    signIn: '/admin/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (token && token.sub) {
        session.user.id = token.sub
        session.user.role = token.role as string
      }
      return session
    },
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET || 'your-secret-key',
}

import "next-auth"
import { UserRole } from "@prisma/client"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      email: string
      username: string
      role: UserRole
      firstName?: string
      lastName?: string
    }
  }

  interface User {
    id: string
    email: string
    username: string
    role: UserRole
    firstName?: string
    lastName?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role: UserRole
    username: string
    firstName?: string
    lastName?: string
  }
}

import CredentialsProvider from "next-auth/providers/credentials"
import { AuthOptions } from "next-auth"
import { signInApi } from "./loginApi"


export const authOptions: AuthOptions = {
    pages: {
        signIn: '/sign-in',
    },
    providers: [
        CredentialsProvider({
            name: 'credentials',
            credentials: {
                email: { label: "Email", type: "text", placeholder: "Enter email address" },
                password: { label: "Password", type: "password", placeholder: "Enter password" }
            },
            async authorize(credentials) {
                return await signInApi(credentials);
            }
        })
    ],
    secret: process.env.NEXTAUTH_SECRET,
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.accessToken = user.accessToken
                token.id = user.id
            }
            return token
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.accessToken = token.accessToken;
                session.user.id = token.id;
            }
            return session;
        }
    },

}
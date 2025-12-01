import CredentialsProvider from "next-auth/providers/credentials"
import { AuthOptions } from "next-auth"

type UserData = {
    id: string;
    accessToken: string;
    refreshToken: string;
    name: string;
    email: string;
    profilePicUrl: string;
    role: 'user' | 'admin';
    profileComplete: false;
    profileStatus: 'incomplete' | 'complete';
};


export const authOptions : AuthOptions = {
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
                const res = await fetch("https://akil-backend.onrender.com/login", {
                    method: 'POST',
                    body: JSON.stringify(credentials),
                    headers: { "Content-Type": "application/json" }
                });
                const user = await res.json();

                const data: UserData = user.data;

                if (res.ok && user && user.success) {
                    return {
                        email: data.email,
                        id: data.id,
                        name: data.name,
                        image: data.profilePicUrl,
                        accessToken: data.accessToken
                    };
                }

                return null;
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
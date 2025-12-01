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

export async function signInApi(credentials: Record<"email" | "password", string> | undefined) {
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
};
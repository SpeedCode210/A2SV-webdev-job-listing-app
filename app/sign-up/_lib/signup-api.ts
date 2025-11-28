'use server'

export type SignUpCredentials = {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    role: "user";
};

export async function SignUpToServer(credentials : SignUpCredentials) {
    const res = await fetch("https://akil-backend.onrender.com/signup", {
        method: 'POST',
        body: JSON.stringify(credentials),
        headers: { "Content-Type": "application/json" }
    });
    const jsonRes = await res.json();
    console.log(jsonRes);
    if (res.ok && jsonRes && jsonRes.success) {
        return true;
    }
    return false;
}


export async function VerifyEmailInServer(email: string, otp: string) : Promise<'Network Error' | 'Otp Expired' | 'No OTP requested with the given email' | 'Invalid Otp' | 'Success'> {
    const res = await fetch("https://akil-backend.onrender.com/verify-email", {
        method: 'POST',
        body: JSON.stringify({email, otp}),
        headers: { "Content-Type": "application/json" }
    });
    const jsonRes = await res.json();
    console.log(JSON.stringify({email, otp}));

    if (!jsonRes) {
        return 'Network Error';
    }

    if(jsonRes.success) {
        return 'Success';
    }

    return jsonRes.message;
}
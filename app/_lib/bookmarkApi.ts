'use server'

import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/auth";

export async function GetBookmarks() {
    const session = await getServerSession(authOptions);
    if (session && session.user) {
        const bookmarksReq = await fetch('https://akil-backend.onrender.com/bookmarks', {
            headers: new Headers({
                'Authorization': `Bearer ${session.user.accessToken}`
            })
        });

        const bookmarks: { eventID: string }[] = (await bookmarksReq.json()).data;
        return bookmarks;
    }
}

export async function AddBookmark(id: string, accessToken: string | null = null) {

    if (accessToken === null) {
        const session = await getServerSession(authOptions);
        if (!session) return false;
        accessToken = session.user.accessToken;
    }

    const res = await fetch(`https://akil-backend.onrender.com/bookmarks/${id}`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${accessToken}`
        }
    });
    const jsonRes = await res.json();

    if (res.ok && jsonRes && jsonRes.success) {
        return true;
    }
    return false;
}


export async function RemoveBookmark(id: string, accessToken: string | null = null) {

    if (accessToken === null) {
        const session = await getServerSession(authOptions);
        if (!session) return false;
        accessToken = session.user.accessToken;
    }

    const res = await fetch(`https://akil-backend.onrender.com/bookmarks/${id}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${accessToken}`
        }
    });
    const jsonRes = await res.json();

    if (res.ok && jsonRes && jsonRes.success) {
        return true;
    }
    return false;
}


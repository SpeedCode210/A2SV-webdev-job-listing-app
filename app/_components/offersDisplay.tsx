"use client"

import { useEffect, useState } from "react";
import { JobOffer } from "../_lib/JobOffer"
import { Card } from "./Card"
import { AddBookmark, GetBookmarks, RemoveBookmark } from "../_lib/bookmarkApi";
import { useSession } from "next-auth/react";

export default function OffersDisplay({ offers, initialBookmarks }: { offers: JobOffer[], initialBookmarks: boolean[] }) {
    const [bookmarked, setBookmarked] = useState(initialBookmarks);
    const [loading, setLoading] = useState(Array(offers.length).fill(true));
    const session = useSession();

    useEffect(() => {
        if (session.status == "authenticated")
            (async () => {
                const bookmarks = await GetBookmarks();
                const map = new Map();
                offers.forEach((e, i) => {
                    map.set(e.id, i);
                });
                const finalBookmarks = Array(offers.length).fill(false);
                bookmarks!.forEach((e) => {
                    if (map.has(e.eventID))
                        finalBookmarks[map.get(e.eventID)] = true;
                });
                setBookmarked(finalBookmarks);
                setLoading(Array(offers.length).fill(false))
            })();
    }, [session]);

    const handleBookmarkToggled = async (id: string, localId: number) => {

        setLoading(prev => prev.map((e, i) => (i === localId ? true : e)));
        let result = false;
        try {
            result = await (bookmarked[localId] ? RemoveBookmark(id) : AddBookmark(id));
        } catch {
            alert("Error while bookmarking the offer, please refresh the page and retry.");
        }

        setLoading(prev => prev.map((e, i) => (i === localId ? false : e)));

        if (result)
            setBookmarked(prev => prev.map((e, i) => (i === localId ? !e : e)));
        else
            alert("Error while bookmarking the offer, please refresh the page and retry.");

    };

    const [filter, setFilter] = useState<string>('all');

    return (
        <div className='mx-10 xl:w-295 xl:ml-auto xl:mr-auto'>
            <div className='flex justify-between m-5 mt-10 items-center'>
                <div>
                    <h1 className='mt-5 text-3xl font-black text-slate-900 mb-2'>Opportunities</h1>
                    <p className='mb-5 text-gray-500'>Showing {offers.length} results</p>
                </div>
                <div>
                    <div className='text-gray-700'>Filter by:&nbsp;
                        <select className='text-blue-950 focus:outline-none' value={filter} onChange={e => setFilter(e.target.value)}>
                            <option value='all'>All Offers</option>
                            <option value='bookmarks'>Bookmarked Offers</option>
                        </select>
                        <div className="mb-2 inline-block h-7 ml-3 border-l border-gray-200">&nbsp;</div>
                    </div>
                </div>
            </div>
            <div className='mt-2 mb-10'>
                {offers.map((offer, i) => {
                    return (filter == 'all' || bookmarked[i]) && <Card key={offer.id} offer={offer} bookmarked={bookmarked[i]} loading={loading[i]} onToggle={() => handleBookmarkToggled(offer.id, i)} />
                })}
            </div>
        </div>
    );
}
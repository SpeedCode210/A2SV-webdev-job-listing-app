'use client';

import Link from "next/link";
import { JobOffer } from "../_lib/JobOffer";
import { Tag } from "./Tag";
import Image from 'next/image';
import { useSession } from "next-auth/react";
import BookmarkSetIcon from './bookmark_set'
import BookmarkEmptyIcon from "./bookmark_empty";

const fallBackSrc = "https://upload.wikimedia.org/wikipedia/commons/4/49/Question_Circle-Gray.svg";

export function Card({ offer, bookmarked, onToggle, loading }: { offer: JobOffer, bookmarked: boolean, onToggle: () => Promise<void>, loading: boolean }) {
  const { title, orgName, description, location, opType, categories, logoUrl, id } = offer;

  const session = useSession();

  return (
    <section className="flex items-start space-x-7 border border-gray-300 m-2 rounded-3xl px-8 py-4">
      <Image unoptimized width={48} height={48} className="h-12 w-12 mt-2 object-contain" alt='LOGO' src={logoUrl == null || logoUrl == "" ? fallBackSrc : logoUrl} onError={(e) => (e.currentTarget.src = fallBackSrc)} />
      <div className="flex-1">
        <div className="flex">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-slate-900"><Link href={`offer/${id}`}>{title}</Link></h3>
            <p className="text-gray-500 mt-1">{orgName} &bull; {location.join(', ')}</p>
          </div>
          <div>
            {
              session && session.status == "authenticated" && (loading ?
                <div className="w-6 h-6 border-3 m-1 mt-1.5 border-indigo-700 border-t-transparent rounded-full animate-spin"></div>
                : (
                  <button onClick={onToggle} className="p-1 rounded-lg pt-1.5 border border-gray-200 fill-indigo-600 transition-all duration-300 hover:shadow-md hover:shadow-indigo-300 hover:fill-indigo-800 hover:bg-indigo-50">
                    {bookmarked ? <BookmarkSetIcon />
                      : <BookmarkEmptyIcon />}
                  </button>))
            }
          </div>
        </div>
        <p className="mt-2 mb-2">{description}</p>
        {opType == "inPerson" ? (
          <span className="mb-2 mx-1 text-xs font-semibold inline-block bg-emerald-50 text-emerald-400 py-2 px-3 rounded-full">In Person</span>
        ) : (
          <span className="mb-2 mx-1 text-xs font-semibold inline-block bg-orange-50 text-orange-400 py-2 px-3 rounded-full">Remote</span>
        )}
        <div className="mb-2 inline-block h-7 ml-2 border-l border-gray-200">&nbsp;</div>
        {categories.map((tag) => {
          return <Tag key={`${id}.${tag}`} name={tag} />;
        })}
      </div>
    </section>
  )
}
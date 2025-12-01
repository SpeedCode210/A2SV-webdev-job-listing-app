'use client';

import Link from "next/link";
import { JobOffer } from "../_lib/JobOffer";
import { Tag } from "./Tag";
import Image from 'next/image';
import { useSession } from "next-auth/react";

const fallBackSrc = "https://upload.wikimedia.org/wikipedia/commons/4/49/Question_Circle-Gray.svg";

export function Card({ offer, bookmarked, onToggle, loading }: { offer: JobOffer, bookmarked: boolean, onToggle: () => Promise<void>, loading: boolean }) {
  const { title, orgName, description, location, opType, categories, logoUrl, id } = offer;

  const session = useSession();

  return (
    <div className="flex items-start space-x-7 border border-gray-300 m-2 rounded-3xl px-8 py-4">
      <Image unoptimized width={48} height={48} className="h-12 w-12 mt-2 object-contain" alt='LOGO' src={logoUrl == null || logoUrl == "" ? fallBackSrc : logoUrl} onError={(e) => (e.currentTarget.src = fallBackSrc)} />
      <div className="flex-1">
        <div className="flex">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-slate-900"><Link href={`offer/${id}`}>{title}</Link></h3>
            <p className="text-gray-500 mt-1">{orgName} &bull; {location.join(', ')}</p>
          </div>
          <div>
            {
              loading ?
                <div className="w-6 h-6 border-3 m-1 mt-1.5 border-indigo-700 border-t-transparent rounded-full animate-spin"></div>
                : (session && session.status == "authenticated" &&
                  <button onClick={onToggle} className="p-1 rounded-lg pt-1.5 border border-gray-200 fill-indigo-600 transition-all duration-300 hover:shadow-md hover:shadow-indigo-300 hover:fill-indigo-800 hover:bg-indigo-50">
                    {bookmarked ? <svg className="w-7 h-7 " viewBox="0 0 1200 1200" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="m 262.69,1135.7 c -6.0234,0 -12.109,-1.0664 -17.965,-3.3008 -19.586,-7.4648 -32.531,-26.242 -32.531,-47.207 v -978.97 c 0,-27.887 22.621,-50.508 50.508,-50.508 h 696.59 c 27.887,0 50.508,22.621 50.508,50.508 v 978.97 c 0,20.93 -12.898,39.684 -32.449,47.16 -19.559,7.5117 -41.676,2.1484 -55.645,-13.43 l -311.9,-347.42 -309.38,347.29 c -9.7695,10.969 -23.594,16.91 -37.73,16.91 z" />
                    </svg>
                      : <svg className="w-7 h-7" viewBox="0 0 1200 1200" xmlns="http://www.w3.org/2000/svg">
                        <path d="m262.69 1135.7c-6.0234 0-12.109-1.0664-17.965-3.3008-19.586-7.4648-32.531-26.242-32.531-47.207v-978.97c0-27.887 22.621-50.508 50.508-50.508h696.59c27.887 0 50.508 22.621 50.508 50.508v978.97c0 20.93-12.898 39.684-32.449 47.16-19.559 7.5117-41.676 2.1484-55.645-13.43l-311.9-347.42-309.38 347.29c-9.7695 10.969-23.594 16.91-37.73 16.91zm346.97-490.49c14.34 0 28.008 6.0977 37.586 16.766l261.54 291.35v-796.6h-595.57v795.84l258.74-290.44c9.5508-10.727 23.242-16.883 37.609-16.906 0.039062-0.011719 0.0625-0.011719 0.097656-0.011719z" />
                      </svg>} 
                  </button>)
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
    </div>
  )
}
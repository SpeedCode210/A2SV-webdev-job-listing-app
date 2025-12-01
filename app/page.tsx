import { JobOffer } from './_lib/JobOffer';
import NavBar from './_components/NavBar';
import OffersDisplay from './_components/offersDisplay';
import { getServerSession } from 'next-auth';
import { authOptions } from './api/auth/[...nextauth]/auth';


export default async function Home() {

  const req = await fetch('https://akil-backend.onrender.com/opportunities/search', { cache: 'force-cache', next: { revalidate: 3600 } })

  if (req.status != 200) {
    throw new Error(`Failed fetching data from the server (Error ${req.status} : ${req.statusText}).`);
  }

  const offers: JobOffer[] = (await req.json()).data;

  const bookmarked: boolean[] = Array(offers.length).fill(false);

  const session = await getServerSession(authOptions);
  if (session && session.user) {
    const bookmarksReq = await fetch('https://akil-backend.onrender.com/bookmarks', {
      headers: new Headers({
        'Authorization': `Bearer ${session.user.accessToken}`
      })
    });

    const bookmarks: { eventID: string }[] = (await bookmarksReq.json()).data;

    const map = new Map();
    offers.forEach((e, i) => {
      map.set(e.id, i);
    });

    bookmarks.forEach((e) => {
      if (map.has(e.eventID))
        bookmarked[map.get(e.eventID)] = true;
    });
  }

  return (
    <>
      <NavBar />
      <OffersDisplay offers={offers} initialBookmarks={bookmarked}></OffersDisplay>
    </>
  );
}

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

  return (
    <>
      <NavBar />
      <OffersDisplay offers={offers} initialBookmarks={bookmarked}></OffersDisplay>
    </>
  );
}

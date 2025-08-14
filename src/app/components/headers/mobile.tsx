import { wait } from "@/lib/wait";
import { Suspense } from "react";
import { unstable_cacheLife as cacheLife } from 'next/cache'
const getData = async () => {
  "use cache";
  cacheLife('twentySec')
  console.log("getting data mobile-----")
  await wait();
  return { message: "Hello there" };
};

export default async function MobileHeader() {
  return (
       <header className="bg-slate-900 text-center space-y-4 py-4">
      <h1>Mobile Header</h1>
      <div>
        <Suspense fallback={<p>loading....</p>}>

        <Comp/>
        </Suspense>
      </div>
    </header>
  );
}

const Comp = async () => {
  const data = await getData();
  return <p>{data.message}</p>;
};
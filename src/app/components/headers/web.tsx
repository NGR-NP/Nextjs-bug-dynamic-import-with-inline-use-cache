import { wait } from "@/lib/wait";
import { Suspense } from "react";
import { unstable_cacheLife as cacheLife } from 'next/cache'
const getData = async () => {
  "use cache";
  cacheLife('twentySec')
  console.log("getting data web=====")
  await wait();
  return { message: "Hello world" };
};

export default async function WebHeader() {
  return (
    <header className="bg-slate-900 text-center space-y-4 py-4">
      <h1>Web Header</h1>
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
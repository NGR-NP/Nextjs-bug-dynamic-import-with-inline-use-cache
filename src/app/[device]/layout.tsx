import dynamic from "next/dynamic";
import { Suspense } from "react";
import { constDevice } from "@/constants";
// const MobileHeader = dynamic(() => import("../components/headers/mobile"));
// const WebHeader = dynamic(() => import("../components/headers/web"));

import MobileHeader from "../components/headers/mobile";
import WebHeader from "../components/headers/web";


interface MainLayoutProps {
  children: React.ReactNode;
  params: Promise<{ device: string }>;
}
export default async function MainLayout({
  children,
  params,
}: MainLayoutProps) {
  const { device } = await params as {device:TypeDevice}
  return (
    <>
      <Suspense>
        {device == constDevice.mobile ? <MobileHeader /> : <WebHeader />}
      </Suspense>
      {children}
    </>
  );
}

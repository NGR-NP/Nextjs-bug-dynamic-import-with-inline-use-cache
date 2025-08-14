import { NextRequest, NextResponse, userAgent } from "next/server";
import { constDevice, constDeviceArray } from "./constants";

export default function middleware(request: NextRequest) {
  const ua = userAgent(request);
  const url = request.nextUrl.clone();

  const pathnameHasLocale = constDeviceArray.some(
    (device) => startsWith(url.pathname, device) || url.pathname === `/${device}`
  );
  console.log("pathname",url.pathname)
  if (pathnameHasLocale) {
    const mobile = startsWith(url.pathname, constDevice.mobile) ? constDevice.mobile : null;
    const web = startsWith(url.pathname, constDevice.web) ? constDevice.web : null;

    if (mobile) {
      url.pathname = url.pathname.replace(`/${mobile}`, "");
    }
    if (web) {
      url.pathname = url.pathname.replace(`/${web}`, "");
    }
    return NextResponse.redirect(url);
  }

  const platform =
    ua.device.type === constDevice.mobile
      ? constDevice.mobile
      : constDevice.web;

    url.pathname = `/${platform}${url.pathname}`;

    const rewrittenResponse = NextResponse.rewrite(url);

    return rewrittenResponse;
  }

const startsWith = (pathname: string, device: TypeDevice) => {
  return pathname ? pathname?.startsWith(`/${device}/`) : false;
};

export const config = {
 matcher: ['/((?!api|_next/static|_next/image|.*\\.svg|.*\\.png$).*)']
};
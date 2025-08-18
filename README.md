[issues](https://github.com/vercel/next.js/issues/82650#issuecomment-3190011670)

## Bug Report: `next/dynamic` with inline `"use cache"`

This repository reproduces a error in Next.js when using `next/dynamic` to import a component that contains an inline function annotated with `"use cache"`.

**Next.js version:** `15.4.2-canary.46` (Turbopack)

### Problem Description

The application uses a dynamic route `[device]` and a corresponding layout `src/app/[device]/layout.tsx`. This layout determines the device type from headers and dynamically renders either a `<WebHeader>` or a `<MobileHeader>` using `next/dynamic`.

Both header components (`src/app/components/headers/web.tsx` and `mobile.tsx`) are Server Components that contain an async function `getData` which is annotated with `"use cache"`.

When dynamically importing a component that contains a `"use cache"` function, the app fails in **development mode** with a `"It is not allowed to define inline 'use cache'..."` error.

The same code works fine when built for **production** (`next build && next start`).

```bash
# dev mode: fails
pnpm dev

# prod mode: works fine
pnpm build && pnpm start
```

---

**Environment:**

- **Next.js version:** 15.4.2-canary.46
- **Node.js version:** _v22.15.0_
- **Package manager:** pnpm
- **OS:** _Fedora Linux 42 (Workstation Edition)_
- **Turbopack:** Enabled

---

### Steps to Reproduce

1.  Install dependencies with `pnpm install`.
2.  Run the development server with `pnpm dev`.
3.  The dev will throw Error with the following error.

Project structure:

```
src/
├── app
│   ├── components
│   │   └── headers
│   │       ├── mobile.tsx
│   │       └── web.tsx
│   ├── [device]
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── favicon.ico
│   ├── globals.css
│   └── layout.tsx
├── constants
│   └── index.ts
├── lib
│   └── wait.ts
├── middleware.ts
└── types
    └── TypeLocal.ts
```

### Error Message

**Error (dev mode only):**

```
## Error Type
Dev Error

## Error Message
Ecmascript file had an error

## Dev Output
./src/app/components/headers/mobile.tsx:5:3
Ecmascript file had an error

  3 | import { unstable_cacheLife as cacheLife } from 'next/cache'
  4 | const getData = async () => {
> 5 |   "use cache";
    |   ^^^^^^^^^^^
  6 |   cacheLife('twentySec')
  7 |   console.log("getting data mobile-----")
  8 |   await wait();

It is not allowed to define inline "use cache" annotated functions in Client Components. To use "use cache" functions in a Client Component, you can either export them from a separate file with "use cache" or "use server" at the top, or pass them down through props from a Server Component.

Import trace:
  Server Component:
    ./src/app/components/headers/mobile.tsx
    ./src/app/[device]/layout.tsx
```

---

**Expected Behavior:**
Dynamic imports of components containing `"use cache"` functions should behave the same in dev and prod, or the dev-mode restriction should be documented.

---

### Workaround

The error is avoided if the components are imported statically instead of using `next/dynamic`.

For example, changing `src/app/[device]/layout.tsx` to use a standard import works correctly:

```tsx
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
```

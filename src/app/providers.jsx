"use client";

import { WishlistProvider } from "@/contexts/WishlistContext";

export function Providers({ children }) {
  return <WishlistProvider>{children}</WishlistProvider>;
}

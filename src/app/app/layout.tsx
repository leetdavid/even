import { type Metadata } from "next";

// The app itself sits behind sign-in, so only the landing page belongs in search results.
export const metadata: Metadata = { title: "App", robots: { index: false } };

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return children;
}

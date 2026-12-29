import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const REPO_URL = "https://github.com/abhisheksharm-3/votegrity#run-it";

export const metadata: Metadata = {
  title: "Demo closed | Votegrity",
  robots: { index: false },
};

/**
 * Shown in place of every page that needs Appwrite when no backend is configured
 */
export default function DemoClosedPage() {
  return (
    <Layout>
      <main className="relative flex-1 container flex flex-col items-center justify-center text-center gap-6 py-20">
        <h1 className="font-playfair text-5xl md:text-6xl font-bold">Demo closed</h1>
        <p className="max-w-xl text-lg text-gray-600">
          Votegrity was a prototype I built to learn Solidity. Sign-up, login, elections and voting are
          switched off here, and this site collects nothing. The code is public, so you can run it locally.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild className="bg-emerald-700 text-white hover:bg-emerald-800">
            <a href={REPO_URL}>Run it locally</a>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </main>
    </Layout>
  );
}

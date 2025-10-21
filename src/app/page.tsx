"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6">
      {/* Hero Section */}
      <div className="max-w-3xl text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
          Empower Communities with{" "}
          <span className="text-blue-600">SelToken Voting</span>
        </h1>
        <p className="text-gray-600 text-lg md:text-xl mb-8">
          A decentralized token-gated voting platform where every vote counts
          and every token has purpose. Create proposals, mint tokens, and let
          your community decide.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/create-proposal">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-lg">
              Create Proposal
            </Button>
          </Link>
          <Link href="/proposals">
            <Button
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg text-lg"
            >
              View Proposals
            </Button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-sm text-gray-500">
        Built with ❤️ using <span className="font-medium text-gray-700">SelToken</span>
      </footer>
    </div>
  );
}

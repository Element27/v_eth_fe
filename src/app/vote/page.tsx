"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";


interface Proposal {
  id: string;
  title: string;
  description: string;
  options: string[];
}

const mockProposal: Proposal = {
  id: "1",
  title: "Should SelToken implement a mentorship program?",
  description:
    "This proposal aims to introduce a mentorship program to guide young developers in building purpose-driven tech projects.",
  options: ["Yes, we should", "No, not now", "Need more discussion"],
};

export default function VotePage() {
  const [walletAddress, setWalletAddress] = useState("");
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  return (
    <div
      className="min-h-screen flex flex-col items-center py-10 px-4"
    >
      <Card className="w-full max-w-xl backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold text-center text-gray-800">
            Cast Your Vote
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Proposal Info */}
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900">{mockProposal.title}</h2>
            <p className="text-gray-600 mt-2 text-sm">{mockProposal.description}</p>
          </div>

          {/* Wallet Input */}
          <div>
            <label className="text-sm font-medium text-gray-700">Your Wallet Address</label>
            <Input
              type="text"
              placeholder="0x1234...abcd"
              value={walletAddress}
              onChange={(e) => setWalletAddress(e.target.value)}
              className="mt-1"
            />
          </div>

          {/* Vote Options */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-700">Select Your Choice</label>
            {mockProposal.options.map((option) => (
              <div
                key={option}
                className={`p-3 border rounded-xl cursor-pointer transition ${selectedOption === option
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-blue-400"
                  }`}
                onClick={() => setSelectedOption(option)}
              >
                <p className="text-gray-700 font-medium">{option}</p>
              </div>
            ))}
          </div>

          {/* Comment Section (Optional) */}
          {/* <div>
            <label className="text-sm font-medium text-gray-700">Comment (optional)</label>
            <Textarea
              placeholder="Share your thoughts..."
              className="mt-1"
            />
          </div> */}

          {/* Submit Button */}
          <Button
            disabled={!selectedOption || !walletAddress}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl"
          >
            Submit Vote
          </Button>
        </CardContent>
      </Card>

      <p className="text-gray-500 text-sm mt-6">
        Votes are tracked by wallet address — each wallet can vote once.
      </p>
    </div>
  );
}

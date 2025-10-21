"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  PieLabelRenderProps
} from "recharts";

// interface Result {
//   option: string;
//   votes: number;
// }
interface PieLabelProps {
  name: string;
  percent?: number;
}

const COLORS = ["#2563EB", "#F97316", "#10B981", "#6B7280"];

const mockProposal = {
  id: "1",
  title: "Should SelToken implement a mentorship program?",
  description:
    "This proposal aims to introduce a mentorship program to guide young developers in building purpose-driven tech projects.",
  totalVotes: 250,
  results: [
    { option: "Yes, we should", votes: 160 },
    { option: "No, not now", votes: 70 },
    { option: "Need more discussion", votes: 20 },
  ],
};

export default function VoteResultPage() {
  const [proposal] = useState(mockProposal);

  const data = proposal.results.map((r) => ({
    name: r.option,
    value: r.votes,
  }));

  return (
    <div
      className="min-h-screen flex flex-col items-center py-10 px-4"
    >
      <Card className="w-full max-w-2xl backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold text-center text-gray-800">
            Proposal Results
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* Proposal Info */}
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900">{proposal.title}</h2>
            <p className="text-gray-600 mt-2 text-sm">{proposal.description}</p>
          </div>

          {/* Pie Chart */}
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, percent }: PieLabelRenderProps) =>
                    `${name ?? "Unknown"} ${((Number(percent) || 0) * 100).toFixed(0)}%`
                  }
                >
                  {data.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Detailed Breakdown */}
          <div className="space-y-3">
            {proposal.results.map((result, index) => {
              const percentage = ((result.votes / proposal.totalVotes) * 100).toFixed(1);
              return (
                <div
                  key={result.option}
                  className="flex items-center justify-between border-b pb-2"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="text-gray-700 font-medium">{result.option}</span>
                  </div>
                  <div className="text-gray-300 text-sm">
                    {result.votes} votes ({percentage}%)
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="text-center pt-4">
            <p className="text-gray-700 text-sm">
              Total Votes:{" "}
              <span className="font-semibold text-gray-300">{proposal.totalVotes}</span>
            </p>
            <Button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl">
              Back to Proposals
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

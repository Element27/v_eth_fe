"use client";

import { useState } from "react";
// import { ethers } from "ethers";
// import { getProviderAndSigner } from "@/utils/ethersConfig";
// import AdminFundedVoting from "@/lib/contracts/AdminFundedVoting.json";
// import SelToken from "@/lib/contracts/SelToken.json";

// const CONTRACT_ADDRESS = "0xYourVotingContractAddress";
// const TOKEN_ADDRESS = "0xYourSelTokenAddress";

export default function CreateProposal() {
  const [funder, setFunder] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [expectedVotes, setExpectedVotes] = useState("");
  const [loading, _setLoading] = useState(false);
  const [message, _setMessage] = useState("");

  // setLoading(false)
  // setMessage(false)

  // const handleCreateProposal = async () => {
  //   try {
  //     if (!funder || !title || !startDate || !endDate || !expectedVotes)
  //       return alert("Please fill all fields");

  //     setLoading(true);
  //     setMessage("Connecting wallet...");

  //     const { signer } = await getProviderAndSigner();

  //     const token = new ethers.Contract(TOKEN_ADDRESS, SelToken.abi, signer);
  //     const voting = new ethers.Contract(CONTRACT_ADDRESS, AdminFundedVoting.abi, signer);

  //     const costPerVote = ethers.parseUnits("1", 18); // assuming 1 SelToken per vote
  //     const totalCost = costPerVote * BigInt(expectedVotes);

  //     setMessage("Approving token allowance...");
  //     const approveTx = await token.approve(CONTRACT_ADDRESS, totalCost);
  //     await approveTx.wait();

  //     const startTimestamp = Math.floor(new Date(startDate).getTime() / 1000);
  //     const endTimestamp = Math.floor(new Date(endDate).getTime() / 1000);

  //     setMessage("Creating proposal...");
  //     const tx = await voting.createProposal(
  //       funder,
  //       title,
  //       description,
  //       startTimestamp,
  //       endTimestamp,
  //       expectedVotes
  //     );
  //     await tx.wait();

  //     setMessage("✅ Proposal created successfully!");
  //   } catch (err: any) {
  //     console.error(err);
  //     setMessage(`❌ Error: ${err.message}`);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // class="min-h-screen bg-[radial-gradient(circle_at_top_left,_#627EEA,_#1F2833)] text-[#EAEAEA]">
  return (
    <div className="w-full py-10 px-6 min-h-screen  text-[#EAEAEA] flex items-center justify-center">
      {/* <div className="w-full max-w-xl mx-auto bg-[#EAEAEA80] p-8 rounded-xl"> */}
      <div className="w-full max-w-xl mx-auto  backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-[#EAEAEA]">Create New Proposal</h1>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Funder Wallet Address"
            value={funder}
            onChange={(e) => setFunder(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />

          <input
            type="text"
            placeholder="Proposal Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />

          <div className="flex gap-4">
            <input
              type="datetime-local"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-1/2 border rounded-lg px-3 py-2"
            />
            <input
              type="datetime-local"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-1/2 border rounded-lg px-3 py-2"
            />
          </div>

          <input
            type="number"
            placeholder="Expected number of voters"
            value={expectedVotes}
            onChange={(e) => setExpectedVotes(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />

          <button
            disabled={loading}
            // onClick={handleCreateProposal}
            className="w-full bg-[#1F2833] text-white py-2 rounded-lg hover:bg-blue-700"
          >
            {loading ? "Processing..." : "Create Proposal"}
          </button>

          {message && (
            <div className="text-center text-sm mt-4 text-gray-600">{message}</div>
          )}
        </div>
      </div>
    </div>
  );
}

// #00E0FF

// #EAEAEA

// #1F2833

// #627EEA

// #E63946

// #F4A261

// #2F2E41
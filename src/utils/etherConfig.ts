import { ethers } from "ethers";

declare global {
  interface Window {
    ethereum?: any;
  }
}

export const getProviderAndSigner = async () => {
  if (!window.ethereum) throw new Error("MetaMask not detected");
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  return { provider, signer };
};

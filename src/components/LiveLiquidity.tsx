import React, { useEffect, useState } from "react";
import { ethers } from "ethers";

// Liquidity wallet address (never shown in UI)
const WALLET_ADDRESS = "0x92b7807bF19b7DDdf89b706143896d05228f3121";
const BSC_RPC = "https://bsc-dataseed.binance.org/";

function LiveLiquidity() {
  const [bnbBalance, setBnbBalance] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBalance() {
      setLoading(true);
      try {
        const provider = new ethers.JsonRpcProvider(BSC_RPC);
        const balance = await provider.getBalance(WALLET_ADDRESS);
        setBnbBalance(Number(ethers.formatEther(balance)));
      } catch {
        setBnbBalance(null);
      } finally {
        setLoading(false);
      }
    }
    fetchBalance();
    const interval = setInterval(fetchBalance, 15000);
    return () => clearInterval(interval);
  }, []);

  const bscScanUrl = `https://bscscan.com/address/${WALLET_ADDRESS}`;

  return (
    <div className="bg-gray-900 rounded-xl p-8 shadow-lg flex flex-col items-center border border-gray-800">
      <h2 className="text-xl font-semibold mb-2">Live Liquidity</h2>
      <a
        href={bscScanUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-3xl font-bold animate-pulse mb-1 text-yellow-400 hover:underline"
        title="View on BscScan"
        style={{ cursor: "pointer" }}
      >
        {loading ? "Loading..." : bnbBalance !== null ? `${bnbBalance.toFixed(4)} BNB` : "Error"}
      </a>
      <div className="text-xxs mt-2 text-gray-500">Auto-updates every 15 seconds</div>
    </div>
  );
}

export default LiveLiquidity;
// hardhat.config.ts
import { defineConfig } from "hardhat/config";
import hardhatVerify from "@nomicfoundation/hardhat-verify";
import "dotenv/config";

const PRIVATE_KEY = process.env.DEPLOYER_KEY || "";

export default defineConfig({
  solidity: "0.8.24",

  networks: {
    "arc-testnet": {
      type: "http", // wajib di Hardhat 3
      url: "https://rpc.testnet.arc.network",
      chainId: 5042002,
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
    },
    stable: {
      type: "http",
      url: "https://rpc.testnet.stable.xyz",
      chainId: 2201,
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
    },
  },

  // plugin list baru Hardhat 3
  plugins: [hardhatVerify],

  // optional: chainDescriptors biar Hardhat tahu explorer ARC & Stable
  chainDescriptors: {
    5042002: {
      name: "ARC Testnet",
      blockExplorers: {
        blockscout: {
          name: "Arcscan",
          url: "https://testnet.arcscan.app",
          apiUrl: "https://testnet.arcscan.app/api",
        },
      },
    },
  },
});

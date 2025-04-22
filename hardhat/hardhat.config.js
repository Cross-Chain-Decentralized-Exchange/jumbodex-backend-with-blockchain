require("@nomicfoundation/hardhat-toolbox");
require("@nomiclabs/hardhat-ethers");
require("dotenv").config();

const {
  PRIVATE_KEY,
  RPC_JUMBO,
  RPC_BSC,
  RPC_POLYGON,
  RPC_ARBITRUM
} = process.env;

/**
 * @type import('hardhat/config').HardhatUserConfig
 */
module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  },

  networks: {
    hardhat: {},

    jumbochain: {
      url: RPC_JUMBO || "https://rpc.jumbochain.org",
      chainId: 1337,
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : []
    },

    bsc: {
      url: RPC_BSC || "https://bsc-dataseed.binance.org",
      chainId: 56,
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : []
    },

    polygon: {
      url: RPC_POLYGON || "https://polygon-rpc.com",
      chainId: 137,
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : []
    },

    arbitrum: {
      url: RPC_ARBITRUM || "https://arb1.arbitrum.io/rpc",
      chainId: 42161,
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : []
    }
  },

  etherscan: {
    // Optional if you want to use Hardhat's verify task
    apiKey: {
      polygon: process.env.POLYGONSCAN_API_KEY || "",
      bsc: process.env.BSCSCAN_API_KEY || "",
      arbitrumOne: process.env.ARBISCAN_API_KEY || ""
    }
  },

  paths: {
    sources: "./contracts",
    tests: "./test",
    scripts: "./scripts",
    artifacts: "./artifacts",
    cache: "./cache"
  }
};


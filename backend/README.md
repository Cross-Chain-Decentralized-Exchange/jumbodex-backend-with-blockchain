# 🌉 JumboBridge – Cross-Chain Bridge & Staking Protocol

JumboBridge enables seamless cross-chain token bridging and staking from EVM-compatible blockchains (BSC, Polygon, Arbitrum, etc.) to **JumboChain**, a high-performance Layer 1 blockchain.

---

## 🚀 Features

- 🔗 **BridgeVault.sol** on source chains: Locks native ERC20 tokens
- 🌐 **JumboBridge.sol** on JumboChain: Mints & burns wrapped tokens
- 🪙 **WrappedERC20.sol**: Mintable token contracts bound to original tokens
- 📡 **Event Listener**: Auto-mints wrapped tokens after lock events
- 💠 **Staking Module**: Stake LP tokens to earn JNFTC and partner rewards
- 🔐 **JWT Auth** for user actions (e.g., claim rewards)

---

## 📦 Project Structure

jumbo-bridge-backend/
 contracts/ # Solidity smart contracts
 deployments/ # Chain-specific deployment scripts
 scripts/ # Test bridge flows and mint/burn logic
 test/ # Unit tests for contracts
 backend/
 src/
 controllers/ # API route controllers
 services/ # Blockchain interaction logic
 routes/ # Express route wiring
 utils/ # Web3 providers, event listener
 models/ # MongoDB schemas
 index.js # Main Express app
 config/
 chains.json # RPC and contract addresses per chain
 docs/ # Architecture and security documentation
 .env # Private keys and secrets (do not commit)
 hardhat.config.js # Hardhat config for compilation & deployment
 package.json
 README.md

 Getting Started
1. Install dependencies
$ npm install
2. Setup environment
Create a .env file at the root:
PORT=4000
MONGODB_URI=mongodb://localhost:27017/jumbo-bridge
JUMBO_RELAYER_PK=your_private_key
JWT_SECRET=your_jwt_secret
3. Compile contracts
$ npx hardhat compile
4. Run backend
$ npm run dev
The server will start on http://localhost:4000.
Simulate Bridge Flow
Run full test using:
$ node scripts/test_bridge_flow.js

Documentation
- bridge-flow.md End-to-end cross-chain bridge explanation
- staking-flow.md LP staking and reward claim
- api-reference.md REST API definitions
- security-audit-checklist.md Smart contract & backend security checklist
Contracts
| Contract | Chain | Description |
|------------------|-------------|--------------------------------------|
| BridgeVault.sol | BSC, Polygon, Arbitrum | Locks user tokens |
| JumboBridge.sol | JumboChain | Mints/burns wrapped tokens |
| WrappedERC20.sol | JumboChain | Deployed per original token |
| Staking.sol | JumboChain | Optional: Stake LPs for rewards |

Contributions & Security
- Submit issues for bugs or enhancements
- Do not commit .env or private keys
- Conduct audits before deploying to production
Powered By
- Hardhat
- Ethers.js
- Express.js
- MongoDB + Mongoose
- JumboChain
 

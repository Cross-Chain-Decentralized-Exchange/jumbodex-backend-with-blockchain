# 🌉 JumboBridge - Cross-Chain Token Bridge Flow

This document outlines the flow of assets from EVM-compatible source chains (e.g., BSC, Polygon, Arbitrum) to JumboChain via the `BridgeVault` and `JumboBridge` smart contracts.

---

## 🔁 Bridge Flow Overview

1. **User locks tokens on a source chain (e.g., BSC) using BridgeVault**
2. **BridgeVault emits a `TokenLocked` event**
3. **Event listener (backend) picks up the event**
4. **Relayer triggers `mintWrappedToken()` on JumboBridge**
5. **JumboChain mints `WrappedERC20` tokens to the user**

---

## 🧩 Bridge Actors

| Actor        | Role                                                                 |
|--------------|----------------------------------------------------------------------|
| User         | Initiates the bridge by locking tokens                               |
| BridgeVault  | Holds tokens on source chain and emits lock events                   |
| Event Listener | Backend daemon listening to source chains for `TokenLocked` events |
| JumboBridge  | Mints and burns wrapped tokens on JumboChain                         |
| WrappedERC20 | Mintable/burnable token bound to a specific original token           |

---

## 📜 Bridge Contracts

### BridgeVault (Source Chain)
- Function: `lockToken(address token, uint256 amount, address recipient)`
- Emits: `TokenLocked(...)`

### JumboBridge (JumboChain)
- Function: `mintWrappedToken(...)`
- Function: `burnWrappedToken(...)`
- Emits: `Minted(...)`, `Burned(...)`

### WrappedERC20
- Mintable and burnable only by JumboBridge

---

## 📡 Event Listener Workflow

- Monitors BridgeVault for `TokenLocked` events
- Validates the lock and associated metadata
- Calls `mintWrappedToken()` on JumboBridge

---

## 🔐 Bridge Security

- Whitelisted tokens only
- Authorized relayers enforced on-chain
- Supports future ZKP or LayerZero-style message proofs

---

# 📥 Jumbo DEX Staking Flow

This section outlines how users can **stake LP tokens** from Jumbo DEX into a reward contract to earn JNFTC or project-specific rewards.

---

## 🧩 Staking Flow Overview

1. **User stakes LP tokens via `/staking/deposit`**
2. **Tokens are transferred to the staking contract**
3. **Rewards accumulate over time**
4. **User can withdraw LP tokens + claim earned rewards**

---

## 🧠 Staking Actors

| Actor        | Role                                         |
|--------------|----------------------------------------------|
| User         | Provides LP tokens                           |
| StakingContract | Receives and tracks deposits              |
| RewardService | Calculates rewards and handles claims       |
| Backend      | Interacts with blockchain and provides API   |

---

## 🏛 Staking Contract Interface

| Function              | Description                     |
|-----------------------|---------------------------------|
| `deposit(address lp, uint256 amount)` | Stake LP tokens |
| `withdraw(address lp, uint256 amount)`| Unstake LP tokens|
| `pendingRewards(lp, user)`           | View unclaimed rewards |
| `claimAllRewards()`                  | Claim all pending rewards |

---

## 📊 Reward Distribution Logic

- Time-based, per-LP-token weight
- Multi-token support possible
- Backend reads `getUserStakeInfo()` for user dashboard

---

# 📖 API Reference

REST endpoints provided by the JumboBridge backend:

---

## 🌉 `/bridge` Endpoints

### `POST /bridge/mint`
Trigger wrapped token minting on JumboChain  
**Body:**
```json
{
  "originalToken": "0x...",
  "recipient": "0x...",
  "amount": "1000000000000000000",
  "sourceChainId": 137,
  "nonce": 5
}


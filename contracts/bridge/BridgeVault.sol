// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract BridgeVault is Ownable {
    struct LockRecord {
        address token;
        address sender;
        address recipient;
        uint256 amount;
        uint256 timestamp;
        uint256 nonce;
    }

    // Events
    event TokenLocked(
        address indexed token,
        address indexed sender,
        address indexed recipient,
        uint256 amount,
        uint256 nonce,
        uint256 timestamp,
        uint256 sourceChainId,
        uint256 destinationChainId
    );

    uint256 public immutable sourceChainId;
    uint256 public destinationChainId;
    uint256 public currentNonce;
    mapping(uint256 => LockRecord) public lockRecords;

    mapping(address => bool) public supportedTokens;

    constructor(uint256 _sourceChainId, uint256 _destinationChainId) {
        sourceChainId = _sourceChainId;
        destinationChainId = _destinationChainId;
    }

    // Admin can whitelist tokens for bridging
    function addSupportedToken(address token) external onlyOwner {
        supportedTokens[token] = true;
    }

    function removeSupportedToken(address token) external onlyOwner {
        supportedTokens[token] = false;
    }

    function lockToken(address token, uint256 amount, address recipient) external {
        require(supportedTokens[token], "Token not supported");
        require(amount > 0, "Amount must be greater than 0");

        // Transfer token from user to vault
        require(IERC20(token).transferFrom(msg.sender, address(this), amount), "Transfer failed");

        uint256 nonce = ++currentNonce;
        uint256 timestamp = block.timestamp;

        lockRecords[nonce] = LockRecord(token, msg.sender, recipient, amount, timestamp, nonce);

        emit TokenLocked(
            token,
            msg.sender,
            recipient,
            amount,
            nonce,
            timestamp,
            sourceChainId,
            destinationChainId
        );
    }

    // Admin emergency function to withdraw tokens
    function emergencyWithdraw(address token, uint256 amount, address to) external onlyOwner {
        require(IERC20(token).transfer(to, amount), "Withdraw failed");
    }
}


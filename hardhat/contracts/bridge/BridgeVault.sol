// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";
import "@openzeppelin/contracts/utils/cryptography/MessageHashUtils.sol";


contract BridgeVault is Ownable(msg.sender) {
    using ECDSA for bytes32;
    using MessageHashUtils for bytes32;

    struct LockRecord {
        address token;
        address sender;
        address recipient;
        uint256 amount;
        uint256 timestamp;
        uint256 nonce;
    }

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

    event TokenUnlocked(
        address indexed token,
        address indexed to,
        uint256 amount,
        uint256 nonce,
        string burnTxHash
    );

    uint256 public immutable sourceChainId;
    uint256 public destinationChainId;
    uint256 public currentNonce;

    mapping(uint256 => LockRecord) public lockRecords;
    mapping(address => bool) public supportedTokens;
    mapping(uint256 => bool) public processedNonces;
    mapping(address => bool) public authorizedRelayers;

    constructor(uint256 _sourceChainId, uint256 _destinationChainId) {
        sourceChainId = _sourceChainId;
        destinationChainId = _destinationChainId;
    }

    // Admin functions
    function addSupportedToken(address token) external onlyOwner {
        supportedTokens[token] = true;
    }

    function removeSupportedToken(address token) external onlyOwner {
        supportedTokens[token] = false;
    }

    function setRelayer(address relayer, bool isActive) external onlyOwner {
        authorizedRelayers[relayer] = isActive;
    }

    // Token locking (for bridging)
    function lockToken(address token, uint256 amount, address recipient) external {
        require(supportedTokens[token], "Token not supported");
        require(amount > 0, "Amount must be greater than 0");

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

    // 🔓 Unlock tokens using relayer-signed proof from JumboChain
    function unlockToken(
        address token,
        address to,
        uint256 amount,
        uint256 nonce,
        string memory burnTxHash,
        bytes memory signature
    ) external {
        require(!processedNonces[nonce], "Nonce already processed");
        require(supportedTokens[token], "Token not supported");

        bytes32 messageHash = keccak256(
            abi.encodePacked(token, to, amount, nonce, burnTxHash, address(this))
        );

        bytes32 ethSignedHash = messageHash.toEthSignedMessageHash();
        address signer = ethSignedHash.recover(signature);

        require(authorizedRelayers[signer], "Invalid relayer signature");

        processedNonces[nonce] = true;

        require(IERC20(token).transfer(to, amount), "Unlock failed");

        emit TokenUnlocked(token, to, amount, nonce, burnTxHash);
    }

    function emergencyWithdraw(address token, uint256 amount, address to) external onlyOwner {
        require(IERC20(token).transfer(to, amount), "Withdraw failed");
    }
}

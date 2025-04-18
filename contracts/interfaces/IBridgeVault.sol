// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IBridgeVault {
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

    function sourceChainId() external view returns (uint256);
    function destinationChainId() external view returns (uint256);
    function currentNonce() external view returns (uint256);
    function lockRecords(uint256 nonce) external view returns (
        address token,
        address sender,
        address recipient,
        uint256 amount,
        uint256 timestamp,
        uint256 _nonce
    );

    function supportedTokens(address token) external view returns (bool);
    
    function lockToken(address token, uint256 amount, address recipient) external;

    function addSupportedToken(address token) external;
    function removeSupportedToken(address token) external;

    function emergencyWithdraw(address token, uint256 amount, address to) external;
}


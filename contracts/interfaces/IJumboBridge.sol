// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IJumboBridge {
    event WrappedTokenCreated(address indexed originalToken, address indexed wrappedToken);
    event Minted(
        address indexed recipient,
        address indexed originalToken,
        uint256 amount,
        uint256 sourceChainId,
        uint256 nonce
    );
    event Burned(
        address indexed sender,
        address indexed wrappedToken,
        uint256 amount,
        address destination,
        uint256 targetChainId
    );

    function originalToWrapped(address originalToken) external view returns (address);
    function wrappedToOriginal(address wrappedToken) external view returns (address);
    function authorizedRelayers(address relayer) external view returns (bool);

    function setRelayer(address relayer, bool isActive) external;

    function registerWrappedToken(address originalToken, string memory name, string memory symbol) external;

    function mintWrappedToken(
        address originalToken,
        address recipient,
        uint256 amount,
        uint256 sourceChainId,
        uint256 nonce
    ) external;

    function burnWrappedToken(
        address wrappedToken,
        uint256 amount,
        address destination,
        uint256 targetChainId
    ) external;
}


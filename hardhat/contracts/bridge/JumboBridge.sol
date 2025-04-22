// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";
import "./Wrappers/WrappedERC20.sol";

contract JumboBridge is Ownable {
    mapping(address => address) public originalToWrapped;
    mapping(address => address) public wrappedToOriginal;
    mapping(address => bool) public authorizedRelayers;
    mapping(uint256 => bool) public processedNonces; // 🚨 Replay protection

    event WrappedTokenCreated(address indexed originalToken, address indexed wrappedToken);
    event Minted(address indexed recipient, address indexed originalToken, uint256 amount, uint256 sourceChainId, uint256 nonce);
    event Burned(address indexed sender, address indexed wrappedToken, uint256 amount, address destination, uint256 targetChainId);

    modifier onlyRelayer() {
        require(authorizedRelayers[msg.sender], "Not authorized relayer");
        _;
    }

    constructor() Ownable(msg.sender) {}

    function setRelayer(address relayer, bool isActive) external onlyOwner {
        authorizedRelayers[relayer] = isActive;
    }

    function registerWrappedToken(address originalToken, string memory name, string memory symbol) external onlyOwner {
        require(originalToWrapped[originalToken] == address(0), "Already registered");

        WrappedERC20 wrapped = new WrappedERC20(name, symbol, address(this));
        address wrappedToken = address(wrapped);

        originalToWrapped[originalToken] = wrappedToken;
        wrappedToOriginal[wrappedToken] = originalToken;

        emit WrappedTokenCreated(originalToken, wrappedToken);
    }

    function mintWrappedToken(
        address originalToken,
        address recipient,
        uint256 amount,
        uint256 sourceChainId,
        uint256 nonce
    ) external onlyRelayer {
        require(!processedNonces[nonce], "Nonce already processed"); // 🔒 Replay check

        address wrappedToken = originalToWrapped[originalToken];
        require(wrappedToken != address(0), "Wrapped token not found");

        WrappedERC20(wrappedToken).mint(recipient, amount);
        processedNonces[nonce] = true; // ✅ Mark nonce used

        emit Minted(recipient, originalToken, amount, sourceChainId, nonce);
    }

    function burnWrappedToken(
        address wrappedToken,
        uint256 amount,
        address destination,
        uint256 targetChainId
    ) external {
        require(wrappedToOriginal[wrappedToken] != address(0), "Not a valid wrapped token");

        WrappedERC20(wrappedToken).burn(msg.sender, amount);

        emit Burned(msg.sender, wrappedToken, amount, destination, targetChainId);
    }
}

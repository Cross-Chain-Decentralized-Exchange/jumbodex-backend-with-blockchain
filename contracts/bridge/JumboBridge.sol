// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";
import "../Wrappers/WrappedERC20.sol";

contract JumboBridge is Ownable {
    // Wrapped token registry
    mapping(address => address) public originalToWrapped;
    mapping(address => address) public wrappedToOriginal;

    // Relayers who can call mint (should be backend or oracle/ZKP verifier)
    mapping(address => bool) public authorizedRelayers;

    // Events
    event WrappedTokenCreated(address indexed originalToken, address indexed wrappedToken);
    event Minted(address indexed recipient, address indexed originalToken, uint256 amount, uint256 sourceChainId, uint256 nonce);
    event Burned(address indexed sender, address indexed wrappedToken, uint256 amount, address destination, uint256 targetChainId);

    modifier onlyRelayer() {
        require(authorizedRelayers[msg.sender], "Not authorized relayer");
        _;
    }

    /// @notice Add a new relayer (backend service or oracle)
    function setRelayer(address relayer, bool isActive) external onlyOwner {
        authorizedRelayers[relayer] = isActive;
    }

    /// @notice Register a wrapped token for a new original token
    function registerWrappedToken(address originalToken, string memory name, string memory symbol) external onlyOwner {
        require(originalToWrapped[originalToken] == address(0), "Already registered");

        WrappedERC20 wrapped = new WrappedERC20(name, symbol, address(this));
        address wrappedToken = address(wrapped);

        originalToWrapped[originalToken] = wrappedToken;
        wrappedToOriginal[wrappedToken] = originalToken;

        emit WrappedTokenCreated(originalToken, wrappedToken);
    }

    /// @notice Mint wrapped tokens on JumboChain after successful lock on source chain
    function mintWrappedToken(address originalToken, address recipient, uint256 amount, uint256 sourceChainId, uint256 nonce) external onlyRelayer {
        address wrappedToken = originalToWrapped[originalToken];
        require(wrappedToken != address(0), "Wrapped token not found");

        WrappedERC20(wrappedToken).mint(recipient, amount);

        emit Minted(recipient, originalToken, amount, sourceChainId, nonce);
    }

    /// @notice Burn wrapped token to prepare for withdrawal to the original chain
    function burnWrappedToken(address wrappedToken, uint256 amount, address destination, uint256 targetChainId) external {
        require(wrappedToOriginal[wrappedToken] != address(0), "Not a valid wrapped token");

        WrappedERC20(wrappedToken).burn(msg.sender, amount);

        emit Burned(msg.sender, wrappedToken, amount, destination, targetChainId);
    }
}


// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract WrappedERC20 is ERC20 {
    address public immutable bridge;

    event Minted(address indexed to, uint256 amount);
    event Burned(address indexed from, uint256 amount);

    modifier onlyBridge() {
        require(msg.sender == bridge, "WrappedERC20: caller is not the bridge");
        _;
    }

    constructor(
        string memory name_,
        string memory symbol_,
        address bridge_
    ) ERC20(name_, symbol_) {
        require(bridge_ != address(0), "WrappedERC20: bridge address is zero");
        bridge = bridge_;
    }

    function mint(address to, uint256 amount) external onlyBridge {
        _mint(to, amount);
        emit Minted(to, amount);
    }

    function burn(address from, uint256 amount) external onlyBridge {
        _burn(from, amount);
        emit Burned(from, amount);
    }

    // Optional override: if wrapped token has custom decimals
    // Uncomment if needed
    // function decimals() public pure override returns (uint8) {
    //     return 6; // e.g., for USDC-style wrapped token
    // }
}

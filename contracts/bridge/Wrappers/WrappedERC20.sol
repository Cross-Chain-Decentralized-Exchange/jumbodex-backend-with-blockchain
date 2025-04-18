// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract WrappedERC20 is ERC20 {
    address public immutable bridge;

    modifier onlyBridge() {
        require(msg.sender == bridge, "WrappedERC20: caller is not the bridge");
        _;
    }

    constructor(string memory name_, string memory symbol_, address bridge_) ERC20(name_, symbol_) {
        require(bridge_ != address(0), "WrappedERC20: bridge address is zero");
        bridge = bridge_;
    }

    function mint(address to, uint256 amount) external onlyBridge {
        _mint(to, amount);
    }

    function burn(address from, uint256 amount) external onlyBridge {
        _burn(from, amount);
    }
}


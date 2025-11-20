// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

import "@openzeppelin/contracts/access/Ownable.sol";

contract Farm2Buyer is Ownable {
    uint256 public listingCount;

    struct Listing {
        uint256 id;
        address payable seller;
        string metadataURI; // IPFS JSON with item details + image
        uint256 priceWei;   // price in wei (use ethers to convert)
        uint256 quantity;
        bool active;
    }

    mapping(uint256 => Listing) public listings;

    event ListingCreated(uint256 indexed id, address indexed seller, string metadataURI, uint256 priceWei, uint256 quantity);
    event ListingPurchased(uint256 indexed id, address indexed buyer, uint256 amount);
    event ListingDeactivated(uint256 indexed id);

    function createListing(string calldata metadataURI, uint256 priceWei, uint256 quantity) external {
        require(priceWei > 0, "Price>0");
        require(quantity > 0, "Qty>0");
        listingCount += 1;
        listings[listingCount] = Listing({
            id: listingCount,
            seller: payable(msg.sender),
            metadataURI: metadataURI,
            priceWei: priceWei,
            quantity: quantity,
            active: true
        });
        emit ListingCreated(listingCount, msg.sender, metadataURI, priceWei, quantity);
    }

    // Buyer pays exact priceWei and seller receives funds immediately
    function buyListing(uint256 id) external payable {
        Listing storage l = listings[id];
        require(l.active, "Not active");
        require(msg.value == l.priceWei, "Send exact price");
        address payable to = l.seller;
        l.active = false; // mark as sold before transfer (safer pattern)
        to.transfer(msg.value);
        emit ListingPurchased(id, msg.sender, msg.value);
    }

    // seller or contract owner can deactivate
    function deactivateListing(uint256 id) external {
        Listing storage l = listings[id];
        require(msg.sender == l.seller || msg.sender == owner(), "Not allowed");
        l.active = false;
        emit ListingDeactivated(id);
    }
}

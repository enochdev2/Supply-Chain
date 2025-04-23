// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SupplyChain {
    address public owner;


    struct ProductDetails {
        string name;
        string description;
        string origin;
        uint256 creationDate;
        uint256 expiryDate;
        uint256 quantity;
        string unit;
        uint256 price;
    }

    struct Product {
        uint256 batchId;
        uint256 productId;
        ProductDetails details;
        uint256 deliveryDate;
        State state;
        address owner;
        OwnerType ownerType;
        address[] history;
    }

    struct Movement {
        address from;
        address to;
        uint256 timestamp;
        string status;
    }

    // Mappings
    mapping(uint256 => Product) public products;
    mapping(uint256 => uint256[]) public batchToProducts;
    mapping(uint256 => Movement[]) public productMovements;

    uint256 public batchCount = 12345;
    uint256[] public allProductIds;
    uint256[] public allBatchIds;

    event CreateBatch(uint256 batchId);
    event CreateProduct(uint256 batchId, uint256 productId);
    event TransferToRetailer(address distributor, address retailer, uint256 price, uint256 quantity, uint256 deliveryDate);
    event SellToConsumer(address retailer, uint256 productId, address Consumer);
    event UpdateProductDetails(uint256 productId);
    event DistributeProduct(uint256 id, address owner);
    event RecordMovement(address retailer);

    enum OwnerType { Farmer, Distributor, Retailer, Consumer }
    enum State { Farm, Distributed, Retail, Sold }
    State public state;

    constructor() {
        owner = msg.sender;
    }

    modifier onlyFarmer() {
        require(msg.sender == owner, "Only owner can perform this action.");
        _;
    }


    modifier inState(State _state) {
        require(state == _state, "Invalid state for this action.");
        _;
    }


    // Function to create a new batch
    function createBatch() public onlyFarmer inState(State.Farm) returns (uint256) {
        batchCount++;
        allBatchIds.push(batchCount);
        emit CreateBatch(batchCount);
        return batchCount;
    }

    // Function to add products to a batch in smaller steps
    function addProductsToBatch(
        uint256 _batchId,
        string memory _name,
        string memory _description,
        string memory _origin,
        uint256 _creationDate,
        uint256 _expiryDate,
        uint256[] memory _quantities,
        string memory _unit,
        uint256 _price
    ) public onlyFarmer inState(State.Farm) {
        require(_batchId <= batchCount, "Batch does not exist");

        for (uint256 i = 0; i < _quantities.length; i++) {
            uint256 productId = _generateProductId(_name, _origin, i);

            ProductDetails memory productDetails = _createProductDetails(
                _name, _description, _origin, _creationDate, _expiryDate, _quantities[i], _unit, _price
            );

            _addProduct(_batchId, productId, productDetails);
        }
    }

    function getAllBatchIds() public view returns (uint256[] memory) {
        return allBatchIds;
    }

    function getAllProductIds() public view returns (uint256[] memory) {
        return allProductIds;
    }


    function getProductIdsByBatch(uint256 _batchId) public view returns (uint256[] memory) {
        return batchToProducts[_batchId];
    }


    function _generateProductId(string memory _name, string memory _origin, uint256 _index) private view returns (uint256) {
        return uint256(keccak256(abi.encodePacked(block.timestamp, _name, _origin, _index)));
    }

    function _createProductDetails(
        string memory _name,
        string memory _description,
        string memory _origin,
        uint256 _creationDate,
        uint256 _expiryDate,
        uint256 _quantity,
        string memory _unit,
        uint256 _price
    ) private pure returns (ProductDetails memory) {
        return ProductDetails({
            name: _name,
            description: _description,
            origin: _origin,
            creationDate: _creationDate,
            expiryDate: _expiryDate,
            quantity: _quantity,
            unit: _unit,
            price: _price
        });
    }

    function _addProduct(
        uint256 _batchId,
        uint256 _productId,
        ProductDetails memory productDetails
    ) private {
        address[] memory emptyHistory;

        Product memory newProduct = Product({
            batchId: _batchId,
            productId: _productId,
            details: productDetails,
            deliveryDate: 0,
            state: State.Farm,
            owner: msg.sender,
            ownerType: OwnerType.Farmer,
            history: emptyHistory
        });

        products[_productId] = newProduct;
        batchToProducts[_batchId].push(_productId);
        allProductIds.push(_productId);

        emit CreateProduct(_batchId, _productId);
    }

    function distributeProducts(
    uint256[] memory _productIds, 
    address _distributor, 
    uint256 _deliveryDate
    ) public onlyFarmer inState(State.Farm) {
    // Loop through the array of product IDs
    for (uint256 i = 0; i < _productIds.length; i++) {
        uint256 _productId = _productIds[i];
        
        // Fetch the product from storage
        Product storage product = products[_productId];

        // Ensure the product is in the 'Farm' state before distribution
        require(product.state == State.Farm, "Product must be in the Farm state to be distributed.");

        // Update the product's details
        product.owner = _distributor;
        product.ownerType = OwnerType.Distributor;
        product.state = State.Distributed;
        product.deliveryDate = _deliveryDate;

        // Record the distributor in the product's history
        product.history.push(_distributor);

        // Log the movement of the product to the distributor
        productMovements[_productId].push(Movement({
            from: msg.sender,            // Farmer's address
            to: _distributor,            // Distributor's address
            timestamp: block.timestamp,  // Current timestamp
            status: "At Distributor"     // Status indicating the product is with the distributor
        }));

        // Emit an event to signal the product has been distributed
        emit DistributeProduct(_productId, _distributor);
    }
}



    function distributesingleProduct(
        uint256 _productId, 
        address _distributor, 
        uint256 _deliveryDate
    ) public onlyFarmer inState(State.Farm) {
        // Fetch the product from storage
        Product storage product = products[_productId];
     
        
        // Ensure the product is in the 'Farm' state before distribution
        require(product.state == State.Farm, "Product must be in the Farm state to be distributed.");

        // Update the product's details
        product.owner = _distributor;
        product.ownerType = OwnerType.Distributor;
        product.state = State.Distributed;
        product.deliveryDate = _deliveryDate;

        // Record the distributor in the product's history
        product.history.push(_distributor);

        // Log the movement of the product to the distributor
        productMovements[_productId].push(Movement({
            from: msg.sender,            // Farmer's address
            to: _distributor,            // Distributor's address
            timestamp: block.timestamp,  // Current timestamp
            status: "At Distributor"     // Status indicating the product is with the distributor
        }));

        // Emit an event to signal the product has been distributed
        emit DistributeProduct(_productId, _distributor);
    }


    function transferSingleToRetailer(
        uint256 _productId, 
        address _retailer, 
        uint256 _deliveryDate
    ) public {
        // Retrieve the product from the mapping
        Product storage product = products[_productId];

        // Ensure the caller is the current owner and that the owner is a distributor
        require(product.owner == msg.sender, "Only the current owner (Distributor) can transfer the product.");
        require(product.ownerType == OwnerType.Distributor, "Only a Distributor can transfer the product to a Retailer.");

        require(product.state == State.Distributed, "Product must be in the Distributed state to be distributed.");


        // Update the product's owner to the retailer
        product.owner = _retailer;

        // Update the product's ownerType to Retailer
        product.ownerType = OwnerType.Retailer;

        // Update the product's state to Retail
        product.state = State.Retail;

        // Set the delivery date for the product
        product.deliveryDate = _deliveryDate;

        // Add the retailer to the product's history
        product.history.push(_retailer);

        // Record the movement of the product to the retailer
        productMovements[_productId].push(Movement({
            from: msg.sender,
            to: _retailer,
            timestamp: block.timestamp,
            status: "At Retailer"
        }));

        // Emit an event to indicate the product has been transferred to the retailer
        emit TransferToRetailer(msg.sender, _retailer, product.details.price, product.details.quantity, _deliveryDate);
    }

function transferToRetailer(
    uint256[] memory _productIds, 
    address _retailer, 
    uint256 _deliveryDate
    ) public {
    // Iterate through each product ID
    for (uint256 i = 0; i < _productIds.length; i++) {
        uint256 productId = _productIds[i];

        // Retrieve the product from the mapping
        Product storage product = products[productId];

        // Ensure the caller is the current owner and that the owner is a distributor
        require(product.owner == msg.sender, "Only the current owner (Distributor) can transfer the product.");
        require(product.ownerType == OwnerType.Distributor, "Only a Distributor can transfer the product to a Retailer.");

        require(product.state == State.Distributed, "Product must be in the Distributed state to be transferred.");

        // Update the product's owner to the retailer
        product.owner = _retailer;

        // Update the product's ownerType to Retailer
        product.ownerType = OwnerType.Retailer;

        // Update the product's state to Retail
        product.state = State.Retail;

        // Set the delivery date for the product
        product.deliveryDate = _deliveryDate;

        // Add the retailer to the product's history
        product.history.push(_retailer);

        // Record the movement of the product to the retailer
        productMovements[productId].push(Movement({
            from: msg.sender,
            to: _retailer,
            timestamp: block.timestamp,
            status: "At Retailer"
        }));

        // Emit an event to indicate the product has been transferred to the retailer
        emit TransferToRetailer(msg.sender, _retailer, product.details.price, product.details.quantity, _deliveryDate);
    }
}

    

    function sellSingleToConsumer(
        uint256 _productId, 
        address _consumer
    ) public  {
        // Retrieve the product from the mapping
        Product storage product = products[_productId];

        // Ensure the caller is the current owner and that the owner is a retailer
        require(product.owner == msg.sender, "Only the current owner (Retailer) can sell the product.");
        require(product.ownerType == OwnerType.Retailer, "Only a Retailer can sell the product to a Consumer.");

        require(product.state == State.Retail, "Product must be in the Retail state to be Sold.");



        // Update the product's owner to the consumer
        product.owner = _consumer;

        // Update the product's ownerType to Consumer
        product.ownerType = OwnerType.Consumer;

        // Update the product's state to Sold
        product.state = State.Sold;

        // Add the consumer to the product's history
        product.history.push(_consumer);

        // Record the movement of the product to the consumer
        productMovements[_productId].push(Movement({
            from: msg.sender,
            to: _consumer,
            timestamp: block.timestamp,
            status: "Sold to Consumer"
        }));

        // Emit an event to indicate the product has been sold to the consumer
        emit SellToConsumer(msg.sender, _productId, _consumer);
    }

    function sellToConsumer(
        uint256[] memory _productIds, 
        address _consumer
        ) public {
        // Iterate through each product ID
        for (uint256 i = 0; i < _productIds.length; i++) {
            uint256 productId = _productIds[i];

            // Retrieve the product from the mapping
            Product storage product = products[productId];

            // Ensure the caller is the current owner and that the owner is a retailer
            require(product.owner == msg.sender, "Only the current owner (Retailer) can sell the product.");
            require(product.ownerType == OwnerType.Retailer, "Only a Retailer can sell the product to a Consumer.");

            require(product.state == State.Retail, "Product must be in the Retail state to be Sold.");

            // Update the product's owner to the consumer
            product.owner = _consumer;

            // Update the product's ownerType to Consumer
            product.ownerType = OwnerType.Consumer;

            // Update the product's state to Sold
            product.state = State.Sold;

            // Add the consumer to the product's history
            product.history.push(_consumer);

            // Record the movement of the product to the consumer
            productMovements[productId].push(Movement({
                from: msg.sender,
                to: _consumer,
                timestamp: block.timestamp,
                status: "Sold to Consumer"
            }));

            // Emit an event to indicate the product has been sold to the consumer
            emit SellToConsumer(msg.sender, productId, _consumer);
        }
    }



    function trackProduct(uint256 _productId) public view returns (Movement[] memory) {
        // Ensure the product exists
        require(products[_productId].productId != 0, "Product does not exist.");

        // Retrieve the product from the mapping
        Product storage product = products[_productId];

        // Ensure that the product has moved beyond the farm state
        require(product.state != State.Farm, "Product has not been distributed yet.");

        // Return the array of movements for the product
        return productMovements[_productId];
    }


    function updateProductDetails(
        uint256 _productId,
        string memory _name,
        string memory _description,
        uint256 _price,
        uint256 _expiryDate,
        uint256 _quantity,
        string memory _unit
    ) public {
        // Retrieve the product from the mapping
        Product storage product = products[_productId];

        // Ensure the product exists
        require(product.productId != 0, "Product does not exist.");

        // Ensure the caller is the current owner of the product
        require(product.owner == msg.sender, "Only the current owner can update the product details.");

        // Ensure the product is not in the 'Sold' state, as details shouldn't be updated after sale
        require(product.state != State.Sold, "Product details cannot be updated after sale.");

        // Update the product's details
        product.details.name = _name;
        product.details.description = _description;
        product.details.price = _price;
        product.details.expiryDate = _expiryDate;
        product.details.quantity = _quantity;
        product.details.unit = _unit;

        // Emit an event to indicate that the product details have been updated
        emit UpdateProductDetails(_productId);
    }



    function recordMovement(
        uint256 _productId,
        address _from,
        address _to,
        string memory _status
    ) public {
        // Ensure the product exists
        require(products[_productId].productId != 0, "Product does not exist.");

        // Ensure the caller is the current owner of the product
        require(products[_productId].owner == msg.sender, "Only the current owner can record the movement.");

        // Record the movement of the product
        productMovements[_productId].push(Movement({
            from: _from,
            to: _to,
            timestamp: block.timestamp,
            status: _status
        }));

        // Update the product's current owner
        products[_productId].owner = _to;

        // Add the new owner to the product's history
        products[_productId].history.push(_to);

        // Emit an event to indicate that the product movement has been recorded
        emit RecordMovement(msg.sender);
    }

}

// 0xd36e4be3832ff62f8ece75bac1bca5d13e6fc061
// 0x4B20993Bc481177ec7E8f571ceCaE8A9e22C02db
// 0x78731D3Ca6b7E34aC0F824c42a7cC18A495cabaB
// 0x617F2E2fD72FD9D5503197092aC168c91465E7f2
// 0x17F6AD8Ef982297579C203069C1DbfFE4348c372
//  0xdD870fA1b7C4700F2BD7f44238821C26f7392148

// 0xAb8483F64d9C6d1EcF9b849Ae677dD3315835cb2
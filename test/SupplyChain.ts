const { expect } = require("chai");
// const { ethers } = require("hardhat");
const hre = require("hardhat");

describe("SupplyChain Contract", function () {
    let SupplyChain:any, supplyChain:any, owner, farmer:any;
    
    before(async function () {
        // Get the contract factory and signers
        const ethers = hre.ethers;
        [owner, farmer] = await hre.viem.getWalletClients();
        SupplyChain = await hre.viem.deployContract("SupplyChain");
        

        // Deploy the contract
        supplyChain = await hre.viem.getPublicClient();
        // await supplyChain.deployed();
    });

    it("Should add a product correctly", async function () {
        // Test data
        const productId = 1;
        const batchId = 1001;
        const name = "Organic Apples";
        const description = "Freshly picked organic apples";
        const origin = "Farm XYZ";
        const creationDate = Math.floor(Date.now() / 1000);
        const expiryDate = creationDate + 60 * 60 * 24 * 7; // 7 days from creation
        const quantity = 100;
        const unit = "kg";
        const price = BigInt("1"); // 1 ETH
        console.log("🚀 ~ price:", price)

        // Call addProduct function
        await supplyChain.connect(farmer).addProduct(
            batchId,
            productId,
            name,
            description,
            origin,
            creationDate,
            expiryDate,
            quantity,
            unit,
            price
        );

        // Retrieve the product from the contract
        const product = await supplyChain.products(productId);

        // Verify the product details
        expect(product.batchId).to.equal(batchId);
        expect(product.productId).to.equal(productId);
        expect(product.name).to.equal(name);
        expect(product.description).to.equal(description);
        expect(product.origin).to.equal(origin);
        expect(product.creationDate).to.equal(creationDate);
        expect(product.expiryDate).to.equal(expiryDate);
        expect(product.quantity).to.equal(quantity);
        expect(product.unit).to.equal(unit);
        expect(product.price).to.equal(price);
        expect(product.owner).to.equal(farmer.address);
        expect(product.ownerType).to.equal(0); // Assuming Farmer is 0 in the OwnerType enum
        expect(product.state).to.equal(0); // Assuming Created is 0 in the State enum
    });


    // it("Should distribute the product correctly", async function () {
    //     // Test data
    //     const productId = 1;
    //     const deliveryDate = Math.floor(Date.now() / 1000) + 60 * 60 * 24; // 1 day from now

    //     // Call distributeProduct function
    //     await supplyChain.connect(farmer).distributeProduct(productId, distributor.address, deliveryDate);

    //     // Retrieve the product from the contract
    //     const product = await supplyChain.products(productId);

    //     // Verify the product state and owner
    //     expect(product.state).to.equal(2); // Assuming Distributed is 2 in the State enum
    //     expect(product.owner).to.equal(distributor.address);
    //     expect(product.ownerType).to.equal(1); // Assuming Distributor is 1 in the OwnerType enum

    //     // Verify the movement record
    //     const movements = await supplyChain.productMovements(productId);
    //     const lastMovement = movements[movements.length - 1];
    //     expect(lastMovement.from).to.equal(farmer.address);
    //     expect(lastMovement.to).to.equal(distributor.address);
    //     expect(lastMovement.status).to.equal("Distributed to Distributor");
    // });


    // it("Should transfer the product to the retailer correctly", async function () {
    //     // Test data
    //     const productId = 1;
    //     const price = ethers.utils.parseEther("2"); // 2 ETH
    //     const quantity = 50; // 50 kg
    //     const deliveryDate = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 2; // 2 days from now

    //     // Call transferToRetailer function
    //     await supplyChain.connect(distributor).transferToRetailer(
    //         productId,
    //         retailer.address,
    //         price,
    //         quantity,
    //         deliveryDate
    //     );

    //     // Retrieve the product from the contract
    //     const product = await supplyChain.products(productId);

    //     // Verify the product state and owner
    //     expect(product.state).to.equal(3); // Assuming Retail is 3 in the State enum
    //     expect(product.owner).to.equal(retailer.address);
    //     expect(product.ownerType).to.equal(2); // Assuming Retailer is 2 in the OwnerType enum
    //     expect(product.price).to.equal(price);
    //     expect(product.quantity).to.equal(quantity);
    //     expect(product.deliveryDate).to.equal(deliveryDate);

    //     // Verify the movement record
    //     const movements = await supplyChain.productMovements(productId);
    //     const lastMovement = movements[movements.length - 1];
    //     expect(lastMovement.from).to.equal(distributor.address);
    //     expect(lastMovement.to).to.equal(retailer.address);
    //     expect(lastMovement.status).to.equal("Transferred to Retailer");
    // });

    // it("Should sell the product to the consumer correctly", async function () {
    //     // Test data
    //     const productId = 1;
    //     const price = ethers.utils.parseEther("3"); // 3 ETH
    //     const quantity = 30; // 30 kg
    //     const purchaseDate = Math.floor(Date.now() / 1000) + 60 * 60 * 24; // 1 day from now

    //     // Call sellToConsumer function
    //     await supplyChain.connect(retailer).sellToConsumer(
    //         productId,
    //         consumer.address,
    //         price,
    //         quantity,
    //         purchaseDate
    //     );

    //     // Retrieve the product from the contract
    //     const product = await supplyChain.products(productId);

    //     // Verify the product state and owner
    //     expect(product.state).to.equal(4); // Assuming Sold is 4 in the State enum
    //     expect(product.owner).to.equal(consumer.address);
    //     expect(product.ownerType).to.equal(3); // Assuming Consumer is 3 in the OwnerType enum
    //     expect(product.price).to.equal(price);
    //     expect(product.quantity).to.equal(quantity);
    //     expect(product.deliveryDate).to.equal(purchaseDate);

    //     // Verify the movement record
    //     const movements = await supplyChain.productMovements(productId);
    //     const lastMovement = movements[movements.length - 1];
    //     expect(lastMovement.from).to.equal(retailer.address);
    //     expect(lastMovement.to).to.equal(consumer.address);
    //     expect(lastMovement.status).to.equal("Sold to Consumer");
    // });

    // it("Should track the product correctly", async function () {
    //     // Test data
    //     const productId = 1;

    //     // Call trackProduct function
    //     const movements = await supplyChain.connect(consumer).trackProduct(productId);

    //     // Verify the movements
    //     expect(movements.length).to.be.greaterThan(0); // Ensure there is at least one movement

    //     const lastMovement = movements[movements.length - 1];
    //     expect(lastMovement.from).to.equal(retailer.address);
    //     expect(lastMovement.to).to.equal(consumer.address);
    //     expect(lastMovement.status).to.equal("Sold to Consumer");

    //     // Verify earlier movements
    //     const secondLastMovement = movements[movements.length - 2];
    //     expect(secondLastMovement.from).to.equal(distributor.address);
    //     expect(secondLastMovement.to).to.equal(retailer.address);
    //     expect(secondLastMovement.status).to.equal("Transferred to Retailer");

    //     const thirdLastMovement = movements[movements.length - 3];
    //     expect(thirdLastMovement.from).to.equal(farmer.address);
    //     expect(thirdLastMovement.to).to.equal(distributor.address);
    //     expect(thirdLastMovement.status).to.equal("Distributed to Distributor");
    // });

    // it("Should update the product details correctly", async function () {
    //     // Test data for updating product details
    //     const productId = 1;
    //     const newDescription = "Updated description";
    //     const newPrice = ethers.utils.parseEther("2"); // 2 ETH
    //     const newQuantity = 75; // 75 kg

    //     // Call updateProductDetails function
    //     await supplyChain.connect(retailer).updateProductDetails(
    //         productId,
    //         newDescription,
    //         newPrice,
    //         newQuantity
    //     );

    //     // Retrieve the product from the contract
    //     const product = await supplyChain.products(productId);

    //     // Verify the product details
    //     expect(product.description).to.equal(newDescription);
    //     expect(product.price).to.equal(newPrice);
    //     expect(product.quantity).to.equal(newQuantity);
    // });

    // it("Should record the movement correctly", async function () {
    //     // Test data for recording movement
    //     const productId = 1;
    //     const newFrom = retailer.address;
    //     const newTo = consumer.address;
    //     const timestamp = Math.floor(Date.now() / 1000);
    //     const status = "Movement Recorded";

    //     // Call recordMovement function
    //     await supplyChain.connect(retailer).recordMovement(
    //         productId,
    //         newFrom,
    //         newTo,
    //         timestamp,
    //         status
    //     );

    //     // Retrieve the movements for the product
    //     const movements = await supplyChain.productMovements(productId);

    //     // Verify the latest movement
    //     const lastMovement = movements[movements.length - 1];
    //     expect(lastMovement.from).to.equal(newFrom);
    //     expect(lastMovement.to).to.equal(newTo);
    //     expect(lastMovement.timestamp).to.equal(timestamp);
    //     expect(lastMovement.status).to.equal(status);
    // });



});


const { expect } = require("chai");

describe("Farm2Buyer", function () {
  it("should add and buy products", async function () {
    const [farmer, buyer] = await ethers.getSigners();

    const Farm = await ethers.getContractFactory("Farm2Buyer");
    const farm = await Farm.deploy();
    await farm.deployed();

    await farm.addProduct("Mango", 1000, 10);
    const product = await farm.products(1);
    expect(product.name).to.equal("Mango");

    await farm.connect(buyer).buyProduct(1, 2, { value: 2000 });
    const newProduct = await farm.products(1);
    expect(newProduct.quantity).to.equal(8);
  });
});

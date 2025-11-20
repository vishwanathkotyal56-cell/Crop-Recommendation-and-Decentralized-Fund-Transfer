// scripts/deploy.js
const { ethers } = require("hardhat");

async function main() {
  const Farm2Buyer = await ethers.getContractFactory("Farm2Buyer");
  const farm = await Farm2Buyer.deploy(); // deploy waits for mining in v6

  // In ethers v6, farm.target is the deployed address
  console.log("Farm2Buyer deployed to:", farm.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

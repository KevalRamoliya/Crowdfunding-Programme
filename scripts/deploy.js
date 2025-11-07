const hre = require("hardhat");

// 0xDc64a140Aa3E981100a9becA4E685f962f0cF6C9

async function main() {
  // Get the contract factory
  const CrowdFunding = await hre.ethers.getContractFactory("CrowdFunding");
  
  // Deploy the contract
  const crowdFunding = await CrowdFunding.deploy();
  
  // Wait for deployment to complete
  await crowdFunding.waitForDeployment();
  
  // Get the contract address
  const address = await crowdFunding.getAddress();
  
  console.log(`CrowdFunding deployed to: ${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
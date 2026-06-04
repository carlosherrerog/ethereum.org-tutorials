const hre = require("hardhat");

async function main() {
  const MyNFT = await hre.ethers.getContractFactory("MyNFT");
  
  console.log("Desplegando contrato en Sepolia...");
  const myNFT = await MyNFT.deploy();

  await myNFT.waitForDeployment();
  const address = await myNFT.getAddress();

  console.log("Contrato desplegado en:", address);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
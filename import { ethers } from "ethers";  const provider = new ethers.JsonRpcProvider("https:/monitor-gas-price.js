# monitor-gas-price
import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider("https://mainnet.base.org");

async function getGasPrice() {
  const gasPrice = await provider.getGasPrice();
  console.log(`Current Base Gas Price: ${ethers.formatUnits(gasPrice, "gwei")} Gwei`);
}

getGasPrice();

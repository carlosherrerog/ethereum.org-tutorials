/*
   ARCHIVO DE CONFIGURACION DE HARDHAT
   1. Conexión: define el "puente" (URL de Alchemy) para salir a Sepolia.
   2. Seguridad: carga las claves privadas desde .env.
   3. Autorización: provee la firma digital para pagar el gas.
   4. Compilación: especifica la versión de Solidity.
*/ 

import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv";

dotenv.config();

const config: HardhatUserConfig = {
  solidity: "0.8.28",
  networks: {
    sepolia: {
      url: process.env.API_URL || "",
      accounts: process.env.PRIVATE_KEY ? [`0x${process.env.PRIVATE_KEY}`] : [],
    },
  },
  etherscan: {
    // ACTUALIZADO A ETHERSCAN V2: Se pasa la clave directamente como string
    apiKey: process.env.ETHERSCAN_API_KEY || ""
  },
  sourcify: {
    enabled: false
  }
};

export default config;
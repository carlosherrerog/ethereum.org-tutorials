require("dotenv").config()
const API_URL = process.env.API_URL
const PUBLIC_KEY = process.env.PUBLIC_KEY
const PRIVATE_KEY = process.env.PRIVATE_KEY

const { createAlchemyWeb3 } = require("@alch/alchemy-web3")
const web3 = createAlchemyWeb3(API_URL)

const contract = require("../artifacts/contracts/MyNFT.sol/MyNFT.json")
const contractAddress = "0x74bC0C87703A792401D6a8079dACbe8C356D973b"
const nftContract = new web3.eth.Contract(contract.abi, contractAddress)

async function mintNFT(tokenURI) {
  const nonce = await web3.eth.getTransactionCount(PUBLIC_KEY, "latest") // obtener el último nonce

  // la transacción
  const tx = {
    from: PUBLIC_KEY,
    to: contractAddress,
    nonce: nonce,
    gas: 500000,
    data: nftContract.methods.mintNFT(PUBLIC_KEY, tokenURI).encodeABI(),
  }

  const signPromise = web3.eth.accounts.signTransaction(tx, PRIVATE_KEY)
  signPromise
    .then((signedTx) => {
      web3.eth.sendSignedTransaction(
        signedTx.rawTransaction,
        function (err, hash) {
          if (!err) {
            console.log(
              "El hash de su transacción es: ",
              hash,
              "\n¡Consulte la zona de espera de Alchemy para ver el estado de su transacción!"
            )
          } else {
            console.log(
              "Algo salió mal al enviar su transacción:",
              err
            )
          }
        }
      )
    })
    .catch((err) => {
      console.log(" La promesa falló:", err)
    })
}

mintNFT("ipfs://bafkreib7u2mjdqpkpufaf3gns7gfn7wbahi2pp5t6i4jjxju6hsbfyukzy")

// https://gateway.pinata.cloud/ipfs/bafkreib7u2mjdqpkpufaf3gns7gfn7wbahi2pp5t6i4jjxju6hsbfyukzy
// => script de interacción,extrae y prepara las credenciales que el script necesita
//    para poder comunicarse con la red Sepolia y mi Smart Contract.

const API_KEY = process.env.API_KEY
const PRIVATE_KEY = process.env.PRIVATE_KEY
const CONTRACT_ADDRES =  process.env.CONTRACT_ADDRES

const { network } = require("hardhat")
const contract = require ("../artifacts/contracts/Helloworld.sol/Helloworld.json")


// PROVEEDOR
const alchemyProvider = new ethers.AlchemyProvider("sepolia", API_KEY)

// FIRMANTE
const signer = new ethers.Wallet (PRIVATE_KEY, alchemyProvider)

//CONTRATO
const helloWorldContract = new ethers.Contract (
    CONTRACT_ADDRES,
    contract.abi,
    signer
)

async function main() {
    const message = await helloWorldContract.message()
    console.log("El mensaje es: " + message)

    console.log("Actualizando el mensaje ...")
    const tx = await helloWorldContract.update("Hola mundo !")

    // wait => hacemos un wait en el objeto de la transacción devuelto. Esto garantiza
    //         que nuestro script espere a que la transacción se mine en la cadena de
    //         bloques antes de salir de la función. Si no se incluyera un wait, es
    //         posible que el script no vea el valor message actualizado en el contrato
    await tx.wait()
    const nuevoMensaje = await helloWorldContract.message()
    console.log("El nuevo mensaje es: " + nuevoMensaje)
}

main()

const alchemyKey = process.env.REACT_APP_ALCHEMY_KEY
console.log("Mi clave leída es:", alchemyKey);
const { createAlchemyWeb3 } = require("@alch/alchemy-web3")
const web3 = createAlchemyWeb3(alchemyKey)

const contractABI = require("../contract-abi.json")
const contractAddress = "0x967187957d31d0912aE57cad1B51F764339AaEe6"

export const helloWorldContract = new web3.eth.Contract(
  contractABI,
  contractAddress
)

// => carga el mensaje actual almacenado en el SM. Hace una llamada a lectura al SM
//	  utilizand la API de Alchemy Web3	
export const loadCurrentMessage = async () => { 
  	const message = await helloWorldContract.methods.message().call()
  	return message
};

// => conectaa el Metamask del usuario a nuestra dapp
export const connectWallet = async () => {
  if (window.ethereum) {
    try {
      const addressArray = await window.ethereum.request({
        method: "eth_requestAccounts",
      })
      const obj = {
        status: "👆🏽 Escribe un mensaje en el campo de texto de arriba.",
        address: addressArray[0],
      }
      return obj
    } catch (err) {
      return {
        address: "",
        status: "😥 " + err.message,
      }
    }
  } else {
    return {
      address: "",
      status: (
        <span>
          <p>
            {" "}
            🦊 <a target="_blank" href={`https://metamask.io/download`}>
              Debes instalar MetaMask, una billetera virtual de Ethereum, en tu
              navegador.
               </a>
          </p>
        </span>
      ),
    }
  }
}


// => comprueba si una cuenta de Ethereum ya está conectada a nuestra dapp al cargar
//	  la página y actualizará nuestra IU en consecuencia.
export const getCurrentWalletConnected = async () => {
  if (window.ethereum) {
    try {
      const addressArray = await window.ethereum.request({
        method: "eth_accounts",
      })
      if (addressArray.length > 0) {
        return {
          address: addressArray[0],
          status: "👆🏽 Escribe un mensaje en el campo de texto de arriba.",
        }
      } else {
        return {
          address: "",
          status: "🦊 Conéctate a MetaMask usando el botón de la esquina superior derecha.",
        }
      }
    } catch (err) {
      return {
        address: "",
        status: "😥 " + err.message,
      }
    }
  } else {
    return {
      address: "",
      status: (
        <span>
          <p>
            {" "}
            🦊 <a target="_blank" href={`https://metamask.io/download`}>
              Debes instalar MetaMask, una billetera virtual de Ethereum, en tu
              navegador.
            </a>
          </p>
        </span>
      ),
    }
  }
}


// => actualiza el mensaje almacenado del SM. Hace una llamada a escritura del SM, por lo
//	  que la billetera Metamask del usuario tendrá que firmar una transacción de Ethereum 
//	  para actualizar el mensaje.
export const updateMessage = async (address, message) => {
  //manejo de errores de entrada
  if (!window.ethereum || address === null) {
    return {
      status:
        "💡 Conecta tu billetera de MetaMask para actualizar el mensaje en la cadena de bloques.",
    }
  }
  if (message.trim() === "") {
    return {
      status: "❌ Tu mensaje no puede ser una cadena vacía.",
    }
  }
  //configurar parámetros de transacción
  const transactionParameters = {
    to: contractAddress, // Obligatorio excepto durante la publicación de contratos.
    from: address, // debe coincidir con la dirección activa del usuario.
    data: helloWorldContract.methods.update(message).encodeABI(),
  }
  //firmar la transacción
  try {
    const txHash = await window.ethereum.request({
      method: "eth_sendTransaction",
      params: [transactionParameters],
    })
    return {
      status: (
        <span>
          ✅{" "}
          <a target="_blank" href={`https://sepolia.etherscan.io/tx/${txHash}`}>
            ¡Consulta el estado de tu transacción en Etherscan!
          </a>
          <br />
          ℹ️ Una vez que la red verifique la transacción, el mensaje se
          actualizará automáticamente.
        </span>
      ),
    }
  } catch (error) {
    return {
      status: "😥 " + error.message,
    }
  }
}


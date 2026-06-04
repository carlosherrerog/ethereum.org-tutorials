import React from "react";
import { useEffect, useState } from "react";
import {
  helloWorldContract,
  connectWallet,
  updateMessage,
  loadCurrentMessage,
  getCurrentWalletConnected,
} from "./util/interact.js";

import alchemylogo from "./alchemylogo.svg";
 
const HelloWorld = () => {
  //state variables
  const [walletAddress, setWallet] = useState(""); // almacena la dirección del monedero del usuario
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("No connection to the network."); //default message
  const [newMessage, setNewMessage] = useState("");

  //called only once
 useEffect(() => {
    async function fetchMessage() {
      const msg = await loadCurrentMessage();
      setMessage(msg);
      addSmartContractListener();

      const {address, status} = await getCurrentWalletConnected();
      setWallet(address);
      setStatus(status);
    }
    fetchMessage(); 
  }, []);


// => configura un oyente que estará atento al evento UpdatedMessages del contrato
  //  y actualizará la IU cuandoo el mensaje cambie en nuestro SM.
  function addSmartContractListener() { //TODO: implement
    
      helloWorldContract.events.UpdatedMessages({}, (error, data) => {
       if (error){
          setStatus(error.message)
        } else {
          setNewMessage (data.returnValues[1])
          setNewMessage ("")
          setStatus ("¡Tu mensaje ha sido actualizado!")
        }
      })
  }


// => configura un oyente que detecta cambios en el estado de la billetera de Metamask
//    del usuario, como cuando el usuario desconecta su billetetra o cambia la dirección.
 function addWalletListener() {
  if (window.ethereum) {
    window.ethereum.on("accountsChanged", (accounts) => {
      if (accounts.length > 0) {
        setWallet(accounts[0])
        setStatus("👆🏽 Escribe un mensaje en el campo de texto de arriba.")
      } else {
        setWallet("")
        setStatus("🦊 Conéctate a MetaMask usando el botón de la esquina superior derecha.")
      }
    })
  } else {
    setStatus(
      <p>
        {" "}
        🦊 <a target="_blank" href={`https://metamask.io/download`}>
          Debes instalar MetaMask, una billetera virtual de Ethereum, en tu navegador.
        </a>
      </p>
    )
  }
}


// => se llamará para conectar la billetera de MetaMask del usuario a nuestra dapp.
  const connectWalletPressed = async () => {
      const walletResponse = await connectWallet();
      setStatus(walletResponse.status);
      setWallet(walletResponse.address);
  };


// => se llamará cuando el usuario quiera actualizar el mensaje almacenado en el SM.
  const onUpdatePressed = async () => {
    const { status } = await updateMessage(walletAddress, newMessage)
    setStatus(status)
  }

  //the UI of our component
  return (
    <div id="container">
      <img id="logo" src={alchemylogo}></img>
      <button id="walletButton" onClick={connectWalletPressed}>
        {walletAddress.length > 0 ? (
          "Connected: " +
          String(walletAddress).substring(0, 6) +
          "..." +
          String(walletAddress).substring(38)
        ) : (
          <span>Connect Wallet</span>
        )}
      </button>

      <h2 style={{ paddingTop: "50px" }}>Current Message:</h2>
      <p>{message}</p>

      <h2 style={{ paddingTop: "18px" }}>New Message:</h2>

      <div>
        <input
          type="text"
          placeholder="Update the message in your smart contract."
          onChange={(e) => setNewMessage(e.target.value)}
          value={newMessage}
        />
        <p id="status">{status}</p>

        <button id="publish" onClick={onUpdatePressed}>
          Update
        </button>
      </div>
    </div>
  );
};

export default HelloWorld;

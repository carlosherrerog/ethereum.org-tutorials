// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// define un contrato llamado 'HelloWorld"
// CONTRATO => es una colecciOn de funciones y datos (su estado)
//          => una vez desplegado, un contraro reside en una direcciOn especIfica de
//             la bockchain de Ethereum.

contract Helloworld {

    // se emite cuando se llama a la funciOn de actualizaciOn
    // EVENTOS => son una forma de que mi contrato comunique que algo ha sucedido en 
    //            a la bockchain a la interfaz de la apliacioN. Los eventos pueden estar
    //            escuchando ciertos eventos y tomar medidas cuando suceden.
    event UpdatedMessages (string oldStr, string newStr);

    // VARIABLES DE ESTADO => son variables cuyos valores se almacenan permanentemente en el
    //                        almacenamiento del contrato. 
    // public => permite que las variables sean accesibles desde fuera de un contrato y crea 
    //           una funciOn a la que los otros contratos o clientes pueden llamar para acceder
    //           al valor
    string public message;


    // CONSTRUCTOR => funciOn especial que solo se ejecuta en la creaciOn del contrato.
    //                Inicializan los datos del contrato
    constructor (string memory initMessage){
        message = initMessage;
    }


    // FUNCION => funciOn pUblica qe acepta un argumento de cadena y actualiza la variable de 
    //            almacenamiento 'message'.
    function update (string memory  newMessage) public {
        string memory oldMsg = message;
        message = newMessage;
        emit UpdatedMessages(oldMsg, newMessage);
    }
}
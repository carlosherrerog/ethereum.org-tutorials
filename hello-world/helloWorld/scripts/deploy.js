// deploy.js => este archivo es el "manual de instrucciones" que le dice a Hardhat cómo tomar un 
//              archivo de Solidity y subirlo a la Blockchain.

// => Importamos ethers desde el entorno de Hardhat para poder usar sus funciones de despliegue.
const { ethers } = require("hardhat");

async function main () {

    // => se busca el contrato compilado llamado "Helloworld" en mis archivos (artifacts).
    // ContractFactory => factoría (objeto para crear otros objetos) que fabrica contratos.
    //                    Automáticamente utiliza la primera cuenta configurada para la transacción,
    //                    que es la clave privada definida en el archivo .env.
    const Helloworld = await ethers.getContractFactory("Helloworld");

    // => se envía la transacción a la red Sepolia para crear el contrato. El argumento "Hello World !"
    //    se envía al constructor de Solidity para inicializar la variable 'message'. 
    //    LA PROMESA devuelve un objeto que inicia el proceso de creación en la red.
    const hello_world = await Helloworld.deploy("Hello World !");

    // => ¡PASO CRÍTICO EN V6! El código debe esperar (await) a que la red Blockchain procese, 
    //    valide y mine el contrato en un bloque antes de poder obtener su dirección final.
    await hello_world.waitForDeployment();

    // => se obtiene la dirección única (0x...) mediante el método getAddress() o la propiedad .target. 
    //    En Ethers v6, la propiedad antigua (.address) ya no existe y devuelve 'undefined'.
    const direccion_final = await hello_world.getAddress();

    // => se imprime en la terminal la dirección definitiva que la Blockchain le ha asignado al
    //    contrato. Esta dirección es la que se compartirá para que otros la vean o interactúen.
    console.log("Contrato desplegado en la dirección:", direccion_final);
}


main()

    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
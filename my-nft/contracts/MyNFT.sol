// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// Código para crear mi colección de NFTs

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";

contract MyNFT is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;

    // la versión v5 requiere especificar quién va a ser el dueño del contrato al desplegarlo,
    // normalmente quién ejecuta el contrato (msg.sender)
    constructor () ERC721 ("MyNFT", "NFT") Ownable (msg.sender) {}

    // recipient especifica la dirección que recibirá su NFT recién acuñado
    // sólo el dueño del contrato puede ejecutar esta orden
    function mintNFT (address recipient, string memory tokenURI) public onlyOwner returns (uint256)
    {
        uint256 newItemId = _nextTokenId;
        _mint (recipient, newItemId);
        _setTokenURI(newItemId, tokenURI);

        _nextTokenId ++;
        return newItemId;       
    }
}
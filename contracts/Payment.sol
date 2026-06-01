pragma solidity ^0.5.16;

contract Payment {
    address public recipient;

    constructor(address _recipient) public {
        recipient = _recipient;
    }

    function receivePayment() public payable {
        require(msg.value > 0, "Le montant envoye doit etre superieur a 0");
    }

    function withdraw() public {
        require(msg.sender == recipient, "Seul le destinataire peut retirer les fonds");
        address(uint160(recipient)).transfer(address(this).balance);
    }

    function getBalance() public view returns (uint) {
        return address(this).balance;
    }
}

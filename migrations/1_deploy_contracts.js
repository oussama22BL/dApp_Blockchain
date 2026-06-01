const Addition = artifacts.require("Addition");
const CryptoConverter = artifacts.require("CryptoConverter");
const GestionChaines = artifacts.require("GestionChaines");
const Positif = artifacts.require("Positif");
const Parite = artifacts.require("Parite");
const TableauNombres = artifacts.require("TableauNombres");
const Rectangle = artifacts.require("Rectangle");
const Payment = artifacts.require("Payment");

module.exports = async function (deployer, network, accounts) {
  await deployer.deploy(Addition, 10, 15);
  await deployer.deploy(CryptoConverter);
  await deployer.deploy(GestionChaines);
  await deployer.deploy(Positif);
  await deployer.deploy(Parite);
  await deployer.deploy(TableauNombres);
  await deployer.deploy(Rectangle, 2, 4, 8, 5);
  await deployer.deploy(Payment, accounts[1] || accounts[0]);
};

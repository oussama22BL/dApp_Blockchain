import { useCallback, useEffect, useMemo, useState } from "react";
import Web3 from "web3";
import { artifacts } from "../contracts";

const GANACHE_CHAIN_ID_HEX = "0x539";
const GANACHE_RPC_URL = "http://127.0.0.1:7545";

function normalizeBlock(block) {
  if (!block) return null;

  return {
    number: block.number,
    hash: block.hash,
    timestamp: block.timestamp,
    parentHash: block.parentHash,
    nonce: block.nonce,
    transactions: Array.isArray(block.transactions) ? block.transactions.length : 0,
    miner: block.miner,
    difficulty: block.difficulty,
    gasLimit: block.gasLimit,
    gasUsed: block.gasUsed,
    size: block.size
  };
}

async function loadBlockInfo(instance, blockNumber) {
  if (!instance || blockNumber === null || blockNumber === undefined) return null;
  const block = await instance.eth.getBlock(blockNumber);
  return normalizeBlock(block);
}

function findAddress(artifact, ids) {
  for (const id of ids) {
    const address = artifact.networks?.[String(id)]?.address;
    if (address) return address;
  }
  return "";
}

async function ensureGanacheNetwork(provider) {
  const currentChainId = await provider.request({ method: "eth_chainId" });
  if (currentChainId === GANACHE_CHAIN_ID_HEX) return;

  try {
    await provider.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: GANACHE_CHAIN_ID_HEX }]
    });
  } catch (switchError) {
    if (switchError.code !== 4902) {
      throw switchError;
    }

    await provider.request({
      method: "wallet_addEthereumChain",
      params: [
        {
          chainId: GANACHE_CHAIN_ID_HEX,
          chainName: "Ganache TP3",
          nativeCurrency: {
            name: "Ether",
            symbol: "ETH",
            decimals: 18
          },
          rpcUrls: [GANACHE_RPC_URL]
        }
      ]
    });
  }
}

async function loadConnection(provider) {
  await ensureGanacheNetwork(provider);
  await provider.request({ method: "eth_requestAccounts" });

  const instance = new Web3(provider);
  const accounts = await instance.eth.getAccounts();
  const id = await instance.eth.net.getId();
  const chainId = await instance.eth.getChainId();
  const block = await instance.eth.getBlockNumber();
  const blockInfo = await loadBlockInfo(instance, block);

  const loaded = {};
  Object.entries(artifacts).forEach(([name, artifact]) => {
    const address = findAddress(artifact, [id, chainId]);
    if (address) {
      loaded[name] = new instance.eth.Contract(artifact.abi, address);
    }
  });

  return {
    instance,
    accounts,
    id,
    chainId,
    block,
    blockInfo,
    loaded,
    label: "MetaMask"
  };
}

export function useBlockchain() {
  const [web3, setWeb3] = useState(null);
  const [account, setAccount] = useState("");
  const [networkId, setNetworkId] = useState("");
  const [chainId, setChainId] = useState("");
  const [lastBlock, setLastBlock] = useState(null);
  const [lastBlockInfo, setLastBlockInfo] = useState(null);
  const [contracts, setContracts] = useState({});
  const [status, setStatus] = useState("Connexion a la blockchain...");
  const [lastTx, setLastTx] = useState(null);

  const buildTransactionInfo = useCallback(
    async (receipt) => {
      if (!receipt || !web3) return receipt;

      try {
        const [transaction, block, balanceWei] = await Promise.all([
          web3.eth.getTransaction(receipt.transactionHash),
          web3.eth.getBlock(receipt.blockNumber),
          receipt.from ? web3.eth.getBalance(receipt.from) : Promise.resolve(null)
        ]);

        return {
          ...receipt,
          transaction,
          block: normalizeBlock(block),
          balanceAfterWei: balanceWei
        };
      } catch (error) {
        return { ...receipt, error: error.message };
      }
    },
    [web3]
  );

  const recordTransaction = useCallback(
    (receipt) => {
      setLastTx(receipt);
      buildTransactionInfo(receipt).then(setLastTx);
    },
    [buildTransactionInfo]
  );

  const connect = useCallback(async () => {
    try {
      if (!window.ethereum) {
        setStatus("MetaMask est requis pour utiliser cette dApp");
        return;
      }

      const connection = await loadConnection(window.ethereum);

      setWeb3(connection.instance);
      setAccount(connection.accounts[0] || "");
      setNetworkId(`${connection.id} / chain ${connection.chainId}`);
      setChainId(connection.chainId);
      setLastBlock(connection.block);
      setLastBlockInfo(connection.blockInfo);
      setContracts(connection.loaded);
      setStatus(
        Object.keys(connection.loaded).length
          ? `Connecte (${connection.label})`
          : "Contrats non deployes sur ce reseau"
      );
    } catch (error) {
      setStatus(error.message || "Connexion impossible");
    }
  }, []);

  const refreshBlock = useCallback(async () => {
    if (!web3) return;
    const block = await web3.eth.getBlockNumber();
    setLastBlock(block);
    setLastBlockInfo(await loadBlockInfo(web3, block));
  }, [web3]);

  useEffect(() => {
    connect();
  }, [connect]);

  useEffect(() => {
    if (!window.ethereum) return undefined;
    const reload = () => connect();
    window.ethereum.on("accountsChanged", reload);
    window.ethereum.on("chainChanged", reload);
    return () => {
      window.ethereum.removeListener("accountsChanged", reload);
      window.ethereum.removeListener("chainChanged", reload);
    };
  }, [connect]);

  const value = useMemo(
    () => ({
      web3,
      account,
      networkId,
      chainId,
      lastBlock,
      lastBlockInfo,
      contracts,
      status,
      lastTx,
      setLastTx: recordTransaction,
      connect,
      refreshBlock,
      rpcUrl: GANACHE_RPC_URL
    }),
    [web3, account, networkId, chainId, lastBlock, lastBlockInfo, contracts, status, lastTx, recordTransaction, connect, refreshBlock]
  );

  return value;
}

const path = require("path");

const ganachePath = path.join(
  process.env.APPDATA || "",
  "npm",
  "node_modules",
  "truffle",
  "node_modules",
  "ganache"
);

const ganache = require(ganachePath);

const port = Number(process.argv[2] || 7545);

const server = ganache.server({
  wallet: {
    deterministic: true,
    totalAccounts: 10,
    defaultBalance: 1000
  },
  chain: {
    chainId: 1337,
    networkId: 1337
  },
  logging: {
    quiet: true
  }
});

server.listen(port, "127.0.0.1", (error) => {
  if (error) {
    console.error(error);
    process.exit(1);
  }
  console.log(`Ganache running on http://127.0.0.1:${port}`);
});

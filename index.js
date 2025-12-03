const express = require("express");
const app = express();
const { seed, client } = require("./db/db");
app.use(express.json());
app.use("/api", require("./db/api"));

const init = async () => {
  await client.connect();
  await seed();
  console.log("tables created and seeded");
  const PORT = 3000;
  app.listen(PORT, () => {
    console.log(`listening on port ${PORT}`);
  });
};

init();

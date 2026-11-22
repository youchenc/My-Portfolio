import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

dotenv.config({
  path: fileURLToPath(new URL("./.env", import.meta.url))
});

const { default: config } = await import("./config/config.js");
const { default: app } = await import("./server/express.js");

// import config from "./config/config.js";
// import app from "./server/express.js";
import mongoose from "mongoose";
// mongoose.Promise = global.Promise;

// Use Google DNS for MongoDB SRV lookup
import dns from "node:dns";
dns.setServers(["8.8.8.8"]);

mongoose
  .connect(config.mongoUri)
  .then(() => {
    console.log("Connected to the database!");
  })
  .catch((error) => {
    console.error("Unable to connect to the database:", error.message);
  });
app.get("/", (req, res) => {
  res.json({ message: "Welcome to My Portfolio application." });
});
app.listen(config.port, (err) => {
  if (err) {
    console.log(err);
  }
  console.info("Server started on port %s.", config.port);
});

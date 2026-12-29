const fs = require("fs");

const key = fs.readFileSync(
  "./firebase-admin-service-key.json",
  "utf8"
);

const base64 = Buffer.from(key, "utf8").toString("base64");

console.log(base64);
const express = require("express");
const app = express();
let data = "This is our initial data over here;";

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.get("/getData", (req, res) => {
  res.send({
    data,
  });
});

app.get("/updateData", (req, res) => {
  data = "my data is updated";
  res.send({
    data,
  });
});

app.listen(3400, (req, res) => {
  console.log("3400 port is running");
});

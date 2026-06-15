const express = require("express");
const app = express();
let data = "This is our initial data over here;";

const waitingList = [];

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.get("/getData", (req, res) => {
  if (data != req.query.latestData) {
    res.json({
      data,
    });
  } else {
    waitingList.push(res);
  }
});

app.get("/updateData", (req, res) => {
  data = req.query.latestData;

  while (waitingList.length > 0) {
    const client = waitingList.pop();

    client.json({
      data,
    });
  }

  res.json({ success: "Data updated successfully" });
});

app.listen(3400, (req, res) => {
  console.log("3400 port is running");
});

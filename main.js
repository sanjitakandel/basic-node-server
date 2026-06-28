const express = require("express");
const app = express();
const port = 3000;
app.use(express.static("public"));
app.get("/", (req, res) => {
  console.log("this is the message from get request");
  res.send("Hello World22!");
});
app.post("/", (req, res) => {
  console.log("this is the message from post request");
  res.send("Hello World from me!");
});
//put is used for updating
app.put("/", (req, res) => {
  console.log("this is the message from put request");
  res.send("Hello World from me!");
});
app.get("/index", (req, res) => {
  console.log("this is the message from index");
  res.sendFile("templets/index.html",{root:__dirname});
});
app.get("/download", (req, res) => {
  console.log("this is the message from index");
  res.download("download/download.pdf","Example.pdf");
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});













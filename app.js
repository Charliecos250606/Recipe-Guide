const express = require("express");
const axios = require("axios");
const path = require("path");
const PORT = 8081;
const app = express();
const API_KEY = "0d5b4ba96cbd44a89f78e272fd0ea9ea";

app.use(express.static(path.join(__dirname, "frontend")));

app.get("/", async (req, res) => {
  console.log("app reached");
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/:search", async (req, res) => {
  console.log(req.query);
  const { query } = req.query;
  const url = `https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&query=${query}&number=48&instructionsRequired=true&addRecipeInformation=true`;
  console.log(`url is: ${url}`);

  const response = await axios.get(url);
  const data = await response.json;
  res.json(response.data);
  console.log(data);
});

app.get("/:information", async (req, res) => {
  const { id } = req.params;
  const url = `https://api.spoonacular.com/recipes/${id}/information`;
  const response = await axios.get(url);
  const data = await response.json;
  res.json(response.data);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

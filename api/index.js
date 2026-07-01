import express from "express";

const api = express.Router();

api.get("/", (req, res) => {
  res.send("Welcome to the API!");
});

export default api;

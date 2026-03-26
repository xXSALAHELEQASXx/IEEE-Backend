const express = require("express");
const mongoose = require("mongoose");

const brandRoutes = require("./routes/brandRoutes");

const app = express();

app.use(express.json());

app.use("/api/v1/brands", brandRoutes);

mongoose
  .connect("mongodb+srv://salaheleqas:iEVZDkFtbfsvWryJ@cluster0.eqzb2es.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB connected ✅"))
  .catch((err) => console.log("Connection failed ", err));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} `);
});

const express = require("express");
const app = express();
const connectDB = require("./src/config/db");
const dotenv = require("dotenv");
const RoutesFichaClinica = require("./src/Routes/fichaClinicaRoute");
const cors = require("cors");

dotenv.config();

const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

//routes
app.use("/api", RoutesFichaClinica);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

connectDB();

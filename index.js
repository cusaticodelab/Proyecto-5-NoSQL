const express = require("express");
const connect = require("./src/src/config/db");
const moviesRouter = require("./src/src/routes/movies.routes");

const server = express();

server.use(express.json());

connect();

//Rutas
server.use("/movies", moviesRouter);

//Ruta no encontrada

server.use((req, res) => {
  return res.status(404).json({ message: "Ruta no encontrada" });
});

server.listen(4080, () => {
  console.log("Servidor levantado en http://localhost:4080");
});

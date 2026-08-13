const express = require("express");

const moviesRouter = express.Router();

const {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
} = require("../controllers/movies.controllers");

moviesRouter.get("/", getAllMovies);
moviesRouter.get("/:id", getMovieById);
moviesRouter.post("/", createMovie);
moviesRouter.put("/:id", updateMovie);
moviesRouter.delete("/:id", deleteMovie);

module.exports = moviesRouter;

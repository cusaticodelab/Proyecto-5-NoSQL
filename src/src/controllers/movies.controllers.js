const Movie = require("../models/movie.model");

const getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    return res.status(200).json(movies);
  } catch (error) {
    return res.status(500).json({
      message: "Error obteniendo las películas",
      error: error.message,
    });
  }
};

const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findById(id);
    if (!movie) {
      return res
        .status(404)
        .json({ message: "No se encuentra la película con ese id" });
    }
    return res.status(200).json(movie);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error obteniendo la película", error: error.message });
  }
};

const createMovie = async (req, res) => {
  try {
    const newMovie = new Movie(req.body);
    await newMovie.save();
    return res.status(201).json(newMovie);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error creando la película", error: error.message });
  }
};

const updateMovie = async (req, res) => {
  try {
    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );
    if (!updatedMovie) {
      return res.status(404).json({
        message: "Error actualizando la película",
        error: error.message,
      });
    }
    return res.status(200).json("Película actualizada");
  } catch (error) {
    return res.status(500).json({
      message: "Error actualizando la película",
      error: error.message,
    });
  }
};

const deleteMovie = async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: "Serie borrada correctamente" });
  } catch (error) {
    return res.status(500).json({
      message: "Error borrando la película",
      error: error.message,
    });
  }
};

/* const deleteMovie = async (req, res) => {
  try {
    const deletedMovie = await Movie.findByIdAndDelete(req.params.id);
    if (!deletedMovie) {
      return res
        .status(404)
        .json({ message: "Error borrando la película", error: error.message });
    }
    return res.status(200).json(deletedMovie)
  } catch (error) {
    return res
      .status(500)
      .json({
        message: "Error borrando la película",
        error: error.message,
      });
  }
}; */

module.exports = {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
};

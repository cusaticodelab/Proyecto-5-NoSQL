const mongoose = require("mongoose");

const Movie = require("./src/src/models/movie.model");

const moviesData = [
  {
    title: "Inception",
    genre: "Science Fiction",
    director: "Christopher Nolan",
    year: 2010,
    rating: 8.8,
    watched: true,
  },
  {
    title: "The Dark Knight",
    genre: "Action",
    director: "Christopher Nolan",
    year: 2008,
    rating: 9.0,
    watched: true,
  },
  {
    title: "The Shawshank Redemption",
    genre: "Drama",
    director: "Frank Darabont",
    year: 1994,
    rating: 9.3,
    watched: true,
  },
  {
    title: "The Hangover",
    genre: "Comedy",
    director: "Todd Phillips",
    year: 2009,
    rating: 7.7,
    watched: false,
  },
  {
    title: "The Conjuring",
    genre: "Horror",
    director: "James Wan",
    year: 2013,
    rating: 7.5,
    watched: true,
  },
  {
    title: "Titanic",
    genre: "Romance",
    director: "James Cameron",
    year: 1997,
    rating: 7.9,
    watched: true,
  },
  {
    title: "Se7en",
    genre: "Thriller",
    director: "David Fincher",
    year: 1995,
    rating: 8.6,
    watched: false,
  },
  {
    title: "Interstellar",
    genre: "Science Fiction",
    director: "Christopher Nolan",
    year: 2014,
    rating: 8.7,
    watched: true,
  },
  {
    title: "The Grand Budapest Hotel",
    genre: "Comedy",
    director: "Wes Anderson",
    year: 2014,
    rating: 8.1,
    watched: false,
  },
  {
    title: "Gladiator",
    genre: "Action",
    director: "Ridley Scott",
    year: 2000,
    rating: 8.5,
    watched: true,
  },
  {
    title: "Pulp Fiction",
    genre: "Thriller",
    director: "Quentin Tarantino",
    year: 1994,
    rating: 8.9,
    watched: true,
  },
  {
    title: "Forrest Gump",
    genre: "Drama",
    director: "Robert Zemeckis",
    year: 1994,
    rating: 8.8,
    watched: true,
  },
  {
    title: "The Matrix",
    genre: "Science Fiction",
    director: "Lana Wachowski",
    year: 1999,
    rating: 8.7,
    watched: false,
  },
  {
    title: "The Notebook",
    genre: "Romance",
    director: "Nick Cassavetes",
    year: 2004,
    rating: 7.8,
    watched: false,
  },
  {
    title: "A Quiet Place",
    genre: "Horror",
    director: "John Krasinski",
    year: 2018,
    rating: 7.5,
    watched: true,
  },
];

const seedDataBase = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/moviesdb");
    console.log("Conectado con la base de datos");

    await Movie.deleteMany();
    console.log("Borrando colección de películas");

    await Movie.insertMany(moviesData);
    console.log("Insertando películas en la base de datos");
  } catch (error) {
    console.error("Error ejecutando la semilla", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("Desconectado de la base de datos");
  }
};

seedDataBase();

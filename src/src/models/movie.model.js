const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
    title: {type: String, required: true, trim: true },
    genre: {type: String, required: true, enum: ["Action", "Comedy", "Drama", "Horror", "Romance", "Science Fiction", "Thriller"]
     },
    director: {type: String, required: true, trim: true },
    year: {type: Number, required: true, min: 1900 },
    rating: {type: Number, required: false, min: 0, max: 10, default: 0 },
    watched: {type: Boolean, required: false, default: false }
}, {
    timestamps: true,
    versionKey: false,
});

const Movie = mongoose.model("Movie", movieSchema);

module.exports = Movie;
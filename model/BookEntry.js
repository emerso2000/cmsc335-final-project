const mongoose = require('mongoose');
const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    openLibraryId: {
        type: String,
        required: true,
        unique: true
    },
    coverId: {
        type: Number,
        default: null
    },
    publicationYear: {
        type: Number,
        default: null
    },
    status: {
        type: String,
        enum: ['Want to read', 'Current reading', 'finished'],
        default: 'Want to read'
    },
    rating: {
        type: Number,
        min: 1,
        max: 5,
        default: null
    },
    dateAdded: {
      type: Date,
      default: Date.now
    },
    dateCompleted: {
        type: Date,
        default: null
    }
})

const BookEntry = mongoose.model('BookEntry', bookSchema);
module.exports = BookEntry;
const express = require('express')
const axios = require('axios')
const BookEntry = require('./model/BookEntry');
const router = express.Router()

router.get('/', (req,res) => {
    res.render('index')
})


router.post('/search', async(req, res) => {
    const search = req.body.search;
    try{
        const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(search)}&limit=20`;
        const out = await axios.get(url);
        res.render('results', {books: out.data.docs});
    }catch(err){
        res.send('Eror searching for books');
    }
});

router.post('/library/add', async(req, res) => {
    try{
        const entry = new BookEntry({
            title: req.body.title,
            author: req.body.author,
            openLibraryId: req.body.openLibraryId,
            coverId: req.body.coverId,
            publicationYear: req.body.publicationYear
        });
        await entry.save();
        res.redirect('/library');
    }catch(err){
        res.send('error adding book');
    }
})

router.get('/library', async(req, res) => {
    const books = await BookEntry.find();
    res.render('library', {books: books});
})

router.post('/library/update/:id', async(req,res) => {
    try{
        await BookEntry.findByIdAndUpdate(req.params.id, {
            status: req.body.status
        });
        res.redirect('/library');
    }catch(err){
        res.send('Error updating status');
    }
})

router.post('/library/delete/:id', async(req, res) => {
    try{
        await BookEntry.findByIdAndDelete(req.params.id);
        res.redirect('/library');
    }catch(err){
        res.send('Error delete book')
    }
})

module.exports = router;
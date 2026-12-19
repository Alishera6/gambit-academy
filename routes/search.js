const express = require('express');
const { search, item } = require('../controllers/searchController');

const router = express.Router();

router.get('/search', search); // query parameter: /search?q=...
router.get('/item/:id', item); // route parameter: /item/42

module.exports = router;

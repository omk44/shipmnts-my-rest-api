const express = require('express');
const router = express.Router();
const {
    createRate,
    createSearch,
    } = require('../controllers/rateController');
router.post('/', createRate);
router.post('/', createSearch);

module.exports = router;
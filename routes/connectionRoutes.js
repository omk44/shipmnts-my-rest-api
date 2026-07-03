const express = require('express');
const router = express.Router();
const {
    createConnection,
    patchConnection,
    } = require('../controllers/connectionController');

router.post('/', createConnection);
router.patch('/', patchConnection);
module.exports = router;
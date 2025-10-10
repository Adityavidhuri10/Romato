const express = require('express');
const foodPartnerController = require('../controllers/food-partner.controller');
const authMiddleWare = require('../middleware/auth.middleware');
const router = express.Router();

router.get('/:id',
    authMiddleWare.authUserMiddleWare,
    foodPartnerController.getFoodPartnerById
)    
module.exports = router;
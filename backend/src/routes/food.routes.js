const express  = require('express');
const foodController = require('../controllers/food.controller');
const authMiddleWare = require('../middleware/auth.middleware');
const router = express.Router();
const multer = require('multer');
const { route } = require('./auth.routes');

const upload =  multer({
    storage : multer.memoryStorage(),
})

router.post('/',
    authMiddleWare.authFoodPartnerMiddleWare,
    upload.single("mama"),
    foodController.createFood)

router.get('/',
    authMiddleWare.authUserMiddleWare,
    foodController.getFoodItems)

router.post('/like',
        authMiddleWare.authUserMiddleWare,
        foodController.likeFood
    )

router.post('/save',
        authMiddleWare.authUserMiddleWare,
        foodController.saveFood       
)    

router.get('/save',
    authMiddleWare.authUserMiddleWare,
    foodController.getSavedFoods
)
module.exports = router;
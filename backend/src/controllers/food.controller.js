const foodModel  = require('../models/food.model');
const storageService  = require('../services/storage.service')
const likeModel = require('../models/likes.model');
const saveModel = require('../models/save.model');
const {v4:uuid} = require("uuid");

async function createFood(req,res) {

    const fileUploadResult = await storageService.uploadFile(req.file.buffer,uuid());
    
    const foodItem = await foodModel.create({
        name  : req.body.name,
        description : req.body.description,
        video : fileUploadResult.url,
        foodPartner : req.foodPartner._id
    })
    res.status(201).json({
        message : "Food created successfully",
        food : foodItem


    })
}

async function getFoodItems(req, res) {
    const foodItems = await foodModel.find({});
    res.status(200).json({
        message: "Food items fetched successfully",
        foodItems: foodItems
    });
}

async function likeFood(req,res) {
    const { foodId } = req.body;
    const userId = req.user._id;

    const isAlreadyLiked = await likeModel.findOne({ 
        user: userId, 
        food: foodId 
    });

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { likeCount:-1 }
    });


    if (isAlreadyLiked) {

       await likeModel.deleteOne({ _id: isAlreadyLiked._id });
         return res.status(200).json({ message: "Food item disliked successfully" });

    }


    const like = await likeModel.create({
        user: userId,
        food: foodId
    });

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { likeCount:1 }
    }); 


    return res.status(201).json({ message: "Food item liked successfully", like });

}

async function saveFood(req, res) {

    const { foodId } = req.body;
    const user = req.user;

    const isAlreadySaved = await saveModel.findOne({
        user: user._id,
        food: foodId
    })

    if (isAlreadySaved) {
        await saveModel.deleteOne({
            user: user._id,
            food: foodId
        })


        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { savesCount: -1 }
        })

        return res.status(200).json({
            message: "Food unsaved successfully"
        })
    }

    const save = await saveModel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { savesCount: 1 }
    })

    res.status(201).json({
        message: "Food saved successfully",
        save
    })

}

async function getSavedFoods(req, res) {
    const user = req.user;
    const savedFoods = await saveModel.find({ user: user._id }).populate('food');

    res.status(200).json({
        message: "Saved foods fetched successfully",
        savedFoods
    })
}

module.exports = {
    createFood,
    getFoodItems,
    likeFood,
    saveFood,
    getSavedFoods
}
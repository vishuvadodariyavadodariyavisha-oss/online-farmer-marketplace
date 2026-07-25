const express = require("express")

const postTable = require('../models/postSchema');
const APP_STATUS = require("../enum/status");

exports.createPost = async(req,res)=>{
    try{
        const{caption,image,userId}= req.body;

        const post= new post({
            caption,
            image,
            useId
        });

        await post.save();

        res.status(201).json({
           status:APP_STATUS.SUCCESS,message:"post created successfully",
           data:post
        });
    }catch(error){
        return res.status(500).json({ status: APP_STATUS.FAILED, message: "Internal Server Error" });
    }
}

exports.getAllPosts= async(req,res)=>{
    try{
        const posts = await postTable.find()

        .populate("userId","name email")
        .populate("comments.userId","name");

        res.status(200).json({status:APP_STATUS.SUCCESS,data:posts});
    }
    catch(error){
        return res.status(500).json({ status: APP_STATUS.FAILED, message: "Internal Server Error" });
    }
}

exports.getPostById= async(req,res)=>{
    try{
        const post = await postTable.findById(req.params.id);
        if(!post){
            res.status(401).json({status:APP_STATUS.SUCCESS,message:"post not found"});
        }
        res.status(200).json({status:APP_STATUS.SUCCESS,data:post});
    }
    catch(error){
        return res.status(500).json({ status: APP_STATUS.FAILED, message: "Internal Server Error" });
    }
}

exports.updatePost= async(req,res)=>{
    try{
        const post = await postTable.findByIdAndUpdate(req.params.id);
        if(!post){
            res.status(401).json({status:APP_STATUS.SUCCESS,message:"post not found"});
        }
        res.status(200).json({status:APP_STATUS.SUCCESS,data:post});
    }
    catch(error){
        return res.status(500).json({ status: APP_STATUS.FAILED, message: "Internal Server Error" });
    }
}

exports.deletePost= async(req,res)=>{
    try{
        const post = await postTable.findByIdAndDelete(req.params.id);
        if(!post){
            res.status(401).json({status:APP_STATUS.SUCCESS,message:"post not found"});
        }
        res.status(200).json({status:APP_STATUS.SUCCESS,data:post});
    }
    catch(error){
        return res.status(500).json({ status: APP_STATUS.FAILED, message: "Internal Server Error" });
    }
}


const postdb=require("../utils/db")
// const postModel=require("../models/userModel")

const {Post,Comment}=require("../models")


const addPosts=async (req,res)=>{
          
       try{

        const {imageUrl,description}=req.body

        const post=await Post.create({imageUrl,description})

        res.status(201).json(post)
        console.log("Post created")

       }
       catch(err){
        res.status(500).json({error:err.message})
        console.log("Error:",err.message)
       }
}

const retriveposts=async (req,res)=>{
    try{
            const posts=await Post.findAll({
                include:Comment
            })
            res.status(200).json(posts)

            console.log("All posts retrieved")
    }
    catch(err){
        res.status(500).json({error:err.message})
        console.log("Error:",err.message)
    }
}

module.exports={addPosts,retriveposts}
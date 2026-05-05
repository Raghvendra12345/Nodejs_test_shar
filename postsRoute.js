

const express=require("express")

const router=express.Router()

const postController=require("../controllers/postsController")

router.post("/add",postController.addPosts)
router.get("/retrieve",postController.retriveposts)

module.exports=router
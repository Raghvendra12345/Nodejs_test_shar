

const express=require("express")

const cors=require("cors")


const app=express()
const port=3500

const postsRouter=require("./routes/postsRoute")
const commentRouter = require("./routes/commentRoute");
const postDB=require("./utils/db")

require("./models")

app.use(express.json())
app.use(cors())


app.use("/post",postsRouter)
app.use("/comment", commentRouter);

app.get("/",(req,res)=>{
    res.send("Hey Good To see you")
})



postDB.sync({force:true}).then(()=>{
    app.listen(port,()=>{
        console.log("server is running absolutely Fine")
    })
})
.catch((err)=>{
    console.log(err.message)
})

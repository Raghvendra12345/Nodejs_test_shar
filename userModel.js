

const {Sequelize,DataTypes}=require("sequelize")

const sequelize=require("../utils/db")


const Post=sequelize.define("Post",{
    id:{
        type:DataTypes.INTEGER,
         primaryKey:true,
         autoIncrement:true,
         allowNull:false

    },
    imageUrl:{
         type:DataTypes.TEXT,
         allowNull:false
    },
    description:{
        type:DataTypes.TEXT,
        allowNull:false
    }
})
module.exports=Post
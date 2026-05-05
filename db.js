

const Sequelize=require("sequelize")

//Creating Connection
const sequelizedata=new Sequelize("social_media_shar","root","Raghav@123",{
    host:"localhost",
    dialect:"mysql"
});


//test Connection
(async ()=>{
    try{
         await sequelizedata.authenticate()
         console.log("Connected Successfully")
    }
    catch(err){
       console.log("Unable to Connect:",err.message)
    }
})();

module.exports=sequelizedata;
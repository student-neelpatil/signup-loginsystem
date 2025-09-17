import mongoose from "mongoose"

 const cardschema=new mongoose.Schema({
  
    title:{
        type:String,
        required:true
    },

    name:{
        type:String,
        required:true
    },


    description:{
        type:String,
        required:true
    },

  


 });

 const Card=mongoose.model('Card',cardschema);

 export default Card;
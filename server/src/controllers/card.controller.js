import Card from "../models/card.model.js";

// const getallcards=()=>{
  
// }


const createcard=async(req,res)=>{
   const {title,name,description}= req.body;

   try {
     
    if(!title || !name || !description){
        return res.json({
            success:false,
            message:"all field are required"
        })
    }

    const existingcard=await Card.findOne({title});

    if(existingcard){
        return res.json({
            success:false,
            message:"card alredy exists"
        })
    }

    //creating newcard

    const newCard=new Card({
        title,name,description
    })

    await newCard.save();
    
   } catch (error) {
    res.json(
        {
            success:false,
            message:error.message
        }
    )
   }
}


const getAllCards = async (req, res) => {
  try {
    const cards = await Card.find(); // Latest first
    res.status(200).json(cards);
  } catch (err) {
    console.error("Error fetching cards:", err);
    res.status(500).json({ message: "Failed to fetch cards" });
  }
};

export default {
    createcard,getAllCards
}
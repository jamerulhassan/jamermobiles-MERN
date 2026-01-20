import { Mobile } from "../../model/schemas/mobileModelSchema.js";

export const mobilesRoute = async (req, res) => {
    const endpoint = req.path.split("/").pop()
    
    try{
        const data = await Mobile.find({brand : endpoint})        
        res.json({mobiles : data})
    }catch(err){
        console.log(err);
    }
}
export const mobileRoute = async (req, res) => {
    const endpoint = req.path.split("/").pop()
    console.log(endpoint);
    
    try{
        const data = await Mobile.find({_id : endpoint})        
        res.json({mobile : data})
    }catch(err){
        console.log(err);
    }
}
import axios from "axios"


 export const fetchData = async (API_URL) =>{
    try {
        const response = await axios.get(API_URL, {withCredentials : true})
        const datas = response.data
        const mobilesArray = datas.mobiles
        return mobilesArray
    } catch (error) {
        console.log(error);   
    }
};
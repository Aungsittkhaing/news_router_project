import { api } from "../lib/constant"

export const GetNewsData = async(arg) => {
    try{
        const {data} = await api.get(arg);
        return data;
    }catch(error){
throw new Error(error.message)
    }
}
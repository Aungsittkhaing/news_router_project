import Axios  from "axios";
import { API_URL } from "../service/baseurl";

export const api = Axios.create({
    baseURL : API_URL
})
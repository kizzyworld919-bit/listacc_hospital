import axios from "axios";
import baseUrl from "./BaseUrl";

const api = axios.create({
    baseURL: baseUrl,
    headers: {

        "constent-type":"application/json"
    }
})

export default api
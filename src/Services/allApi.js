import commonApi from "./commonApi"
import SERVER_URL from "./server_url"

//add
export const addVideoAPI=async(videobody)=>{
return await commonApi("POST",`${SERVER_URL}/allvideos`,videobody)
}

//get
export const getVideoAPI=async()=>{
    return await commonApi("GET",`${SERVER_URL}/allvideos`,"")
}

//delete

export const deleteVideoAPI=async(videoId)=>{
    return await commonApi("DELETE",`${SERVER_URL}/allvideos/${videoId}`,"")
}
//save history

export const saveHistoryAPI=async(reqBody)=>{
    return await commonApi("POST",`${SERVER_URL}/history`,reqBody)
}

//show history

export const getHistoryAPI=async()=>{
    return await commonApi("GET",`${SERVER_URL}/history`,"")

}

// post categories 

export const addCatogoryAPI=async(reqBody)=>{
return await commonApi("POST",`${SERVER_URL}/category`,reqBody)
}

export const getCategoryAPI = async () => {
    return await commonApi("GET",` ${SERVER_URL}/category`, "")
}


export const deleteCategoryAPI = async (categoryId) => {
    return await commonApi("DELETE", `${SERVER_URL}/category/${categoryId}`, "")
}

export const updateCategoryAPI = async (categoryId,reqBody) => {
    return await commonApi("PUT",` ${SERVER_URL}/category/${categoryId}`,reqBody)
}

export const deleteHistoryAPI=async(hisId)=>{

    return await commonApi("DELETE",`${SERVER_URL}/history/${hisId}`,"")
}
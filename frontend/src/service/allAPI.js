import { commanAPI } from "./commanAPI";
import { server_url } from "./server_url";

// registerAPI
export const registerAPI = async(user)=>{
    return await commanAPI('POST',`${server_url}/register`,user,"")
}

// loginAPI
export const loginAPI = async(user)=>{
    return await commanAPI('POST',`${server_url}/login`,user,"")
}

// addProjectAPI
export const addProjectAPI = async(reqBody,reqHeader)=>{
    return await commanAPI('POST',`${server_url}/addproject`,reqBody,reqHeader)
}

// getHomeProjectAPI
export const getHomeProjectAPI = async()=>{
    return await commanAPI('GET',`${server_url}/homeProjects`,"","")
}

// getAllProjectAPI
export const getAllProjectAPI = async(searchKey,reqHeader)=>{
    return await commanAPI('GET',`${server_url}/allProjects?search=${searchKey}`,"",reqHeader)
}

// getUserProjectAPI
export const getUserProjectAPI = async(reqHeader)=>{
    return await commanAPI('GET',`${server_url}/userProjects`,"",reqHeader)
}

// editUserProjectAPI
export const editUserProjectAPI = async(id,reqBody,reqHeader)=>{
    return await commanAPI('PUT',`${server_url}/projects/edit/${id}`,reqBody,reqHeader)
}

// deleteProjects
export const deleteProjectAPI = async(id,reqHeader)=>{
    return await commanAPI('DELETE',`${server_url}/projects/remove/${id}`,{},reqHeader)
}

// getUserDetails
export const getUserDetailsAPI = async(reqHeader)=>{
    return await commanAPI('GET',`${server_url}/userDetails`,"",reqHeader)
}

// editUserProjectAPI
export const updateUserDetailsAPI = async(reqBody,reqHeader)=>{
    return await commanAPI('PUT',`${server_url}/updateUserDetails`,reqBody,reqHeader)
}
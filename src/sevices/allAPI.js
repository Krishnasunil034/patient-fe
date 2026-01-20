import axiosConfig from "./axiosConfig"
import { baseUrl } from "./baseUrl"


export const addPatientApi=async(reqBody)=>{
  return await axiosConfig('post',`${baseUrl}/patients`,reqBody)
}
export const getAllPatientApi=async()=>{
    return await axiosConfig('get',`${baseUrl}/patients`,"")
}
export const deletePatientApi=async(id)=>{
    return await axiosConfig('delete',`${baseUrl}/patients/${id}`,{})
}
export const editPatientApi=async(id,reqBody)=>{
    return await axiosConfig('put',`${baseUrl}/patients/${id}`,reqBody)
}

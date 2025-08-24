import { APPLY_API_ENDPOINT } from '@/constant'
import { setAllAppliedJobs } from '@/redux/jobSlice'
import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

const useGetAllAppliedJobs = () =>{
    const dispatch = useDispatch()
    useEffect(()=>{
        const fetchAllAppliedJobs = async() =>{

          try {
            const res = await axios.get(`${APPLY_API_ENDPOINT}/get`,{withCredentials:true})

            if(res.data.success){
                dispatch(setAllAppliedJobs(res.data.application))
            }
            
          } catch (error) {
            console.log(error);
            
          }  
        }
        fetchAllAppliedJobs()
    },[])
}

export default useGetAllAppliedJobs
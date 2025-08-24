import { JOB_API_ENDPOINT } from "@/constant";
import { setAllJobs } from "@/redux/jobSlice";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";


const useGetAllJobs = () => {
    const dispatch = useDispatch();
    const {searchQuery} = useSelector(store=>store.job)
    useEffect(()=>{
        const fetchAllJobs = async () => {
            try {

                const res = await axios.get(`${JOB_API_ENDPOINT}/all?keyword=${searchQuery}`,{withCredentials:true});

                if(res.data.success){
                    dispatch(setAllJobs(res.data.job))
                }
                
            } catch (error) {
                console.log(error);

                
            }
        }
        fetchAllJobs();
    },[])
}

export default useGetAllJobs;
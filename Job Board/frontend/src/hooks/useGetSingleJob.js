// const { JOB_API_ENDPOINT } = require("@/constant")
// const { setAllJobs, setSingleJob } = require("@/redux/jobSlice")
// const { default: axios } = require("axios")
// const { useEffect } = require("react")
// const { useDispatch } = require("react-redux")

const useGetSingleJob = ()=>{
    const dispatch = useDispatch();
    useEffect(()=>{
        const fetchSingleJob = async (jobId) => {
            try {

                const res = await axios.get(`${JOB_API_ENDPOINT}/get/${jobId}`, {withCredentials:true})
                
                    if(res.data.success){
                        dispatch(setSingleJob(res.data.job))
                    }

            } catch (error) {
                console.log(error);
                
            }
        }
        fetchSingleJob();
    },[])
}

export default useGetSingleJob;
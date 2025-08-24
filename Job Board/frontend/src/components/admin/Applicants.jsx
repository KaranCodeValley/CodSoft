import React, { useEffect } from "react";
import Navbar from "../shared/Navbar";
import ApllicantsTable from "./ApllicantsTable";
import axios from "axios";
import { APPLY_API_ENDPOINT } from "@/constant";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAllApplicants } from "@/redux/applicationSlice";

const Applicants = () => {
  const params = useParams();
  const dispatch = useDispatch();
    const {allApplicants} = useSelector(store => store.application)
  useEffect(() => {
    const fetchAllApplicants = async () => {
      try {
        const res = await axios.get(
          `${APPLY_API_ENDPOINT}/${params.id}/applicants`,
          { withCredentials: true }
        );

        if (res.data.success) {
          dispatch(setAllApplicants(res.data.job));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchAllApplicants();
  }, []);

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto">
        <h1 className="font-bold text-xl">Applicants {allApplicants.applications.length}</h1>

        <ApllicantsTable />
      </div>
    </div>
  );
};

export default Applicants;

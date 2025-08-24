import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Badge } from './ui/badge'
import useGetAllAppliedJobs from '@/hooks/useGetAllAppliedJobs'
import { useSelector } from 'react-redux'

const AppliedJobTable = () => {

  const {allAppliedJobs} = useSelector(store => store.job);
  return (
    <div>
      <Table>
        <TableCaption>All Applied Jobs</TableCaption>
        <TableHeader>
          <TableRow >
            <TableHead>Date</TableHead>
            <TableHead>Job Role</TableHead>
            <TableHead>Company</TableHead>
            <TableHead className={"text-right"}>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {
            allAppliedJobs.length <=  0 ? <span>You haven't applied for any job yet</span> : allAppliedJobs?.map((appliedJob) => (
              <TableRow key={appliedJob?._id}>
                <TableCell>{appliedJob?.createdAt.split("T")[0]}</TableCell>
                <TableCell>{appliedJob?.job?.title}</TableCell>
                <TableCell>{appliedJob?.job?.company?.name}</TableCell>
                <TableCell className={"text-right"}><Badge className={`${allAppliedJobs?.status === "rejected" ? 'bg-red-500 text-white': appliedJob.status === 'approved' ? 'bg-green-600 text-white': 'bg-red-600 text-white'}`}>{appliedJob.status}</Badge></TableCell>
                </TableRow>
            ))

          }
        </TableBody>
      </Table>
    </div>
  )
}

export default AppliedJobTable

import { useEffect, useState } from "react";
import { fetchJobs } from "../api/jobs";
import JobCard from "../components/JobCard";

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs().then((data) => {
      console.log("Jobs fetched:", data); // Debug
      setJobs(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="p-6">Loading jobs...</p>;

  if (jobs.length === 0) return <p className="p-6">No jobs found</p>;

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}

import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  if (!job) return null;

  return (
    <div className="border rounded-lg p-6 shadow-md hover:shadow-xl transition duration-300 bg-white flex flex-col justify-between">
      <div>
        <h3 className="font-bold text-lg mb-2">{job.title}</h3>
        <p className="text-gray-700 mb-1">{job.company}</p>
        <p className="text-gray-500 text-sm">{job.location} • {job.type}</p>
      </div>
      <Link
        to={`/jobs/${job.id}`}
        className="mt-4 text-blue-600 font-semibold hover:underline self-start"
      >
        View Details
      </Link>
    </div>
  );
}

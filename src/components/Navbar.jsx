import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow flex justify-between items-center">
      <h1 className="text-xl font-bold">React Job Portal</h1>
      <div className="flex gap-4">
        <Link to="/" className="hover:text-gray-200">Home</Link>
        <Link to="/jobs" className="hover:text-gray-200">Jobs</Link>
      </div>
    </nav>
  );
}

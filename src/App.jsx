import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import JobList from "./pages/JobList";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<h1 className="p-6 text-2xl">Home Page</h1>} />
        <Route path="/jobs" element={<JobList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

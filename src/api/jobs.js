import jobs from "../data/jobs.json";

export const fetchJobs = () =>
  new Promise((resolve) => setTimeout(() => resolve(jobs), 500));

export const fetchJobById = (id) =>
  new Promise((resolve) =>
    setTimeout(() => resolve(jobs.find((job) => job.id === Number(id))), 500)
  );

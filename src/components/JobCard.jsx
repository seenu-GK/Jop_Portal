import "./JobCard.css";
import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p>{job.location}</p>
      <Link to={`/job/${job.id}`} className="btn">
        View Details
      </Link>
    </div>
  );
}

export default JobCard;
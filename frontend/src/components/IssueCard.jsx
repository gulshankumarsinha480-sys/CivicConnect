import React from "react";
import { Link } from "react-router-dom";
import { formatDate } from "../utils/formatDate";

const IssueCard = ({ issue }) => {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <h3 className="font-bold">{issue.title}</h3>
      <p className="text-sm">{issue.description}</p>
      <p className="text-gray-500 text-xs">{formatDate(issue.date)}</p>
      <Link to={`/issue/${issue.id}`} className="text-blue-500 mt-2 block">
        View Details
      </Link>
    </div>
  );
};

export default IssueCard;

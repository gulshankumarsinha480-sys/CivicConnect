import React from "react";
import { useParams } from "react-router-dom";
import { formatDate } from "../utils/formatDate";

const IssueDetails = () => {
  const { id } = useParams();

  // Dummy data for now
  const issue = {
    id,
    title: "Broken Street Light",
    description: "Street light on Main Road has been broken for 3 days.",
    date: "2025-09-07",
    status: "In Progress",
  };

  return (
    <div className="container mx-auto px-6 lg:px-20 py-10">
      <h1 className="text-3xl font-bold mb-4">{issue.title}</h1>
      <p className="text-gray-600 mb-2">{issue.description}</p>
      <p className="text-sm text-gray-500">Reported: {formatDate(issue.date)}</p>
      <p className="mt-4">
        <span className="font-semibold">Status:</span>{" "}
        <span className="text-blue-600">{issue.status}</span>
      </p>
    </div>
  );
};

export default IssueDetails;

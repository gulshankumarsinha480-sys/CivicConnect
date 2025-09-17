import React, { useContext } from "react";
import { ReportContext } from "../context/ReportContext";
import IssueCard from "../components/IssueCard";

const MyReports = () => {
  const { reports } = useContext(ReportContext);

  return (
    <div className="container mx-auto px-6 lg:px-20 py-10">
      <h1 className="text-2xl font-bold mb-6">My Reports</h1>
      {reports.length === 0 ? (
        <p>No reports submitted yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reports.map((r, i) => (
            <IssueCard key={i} issue={r} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyReports;

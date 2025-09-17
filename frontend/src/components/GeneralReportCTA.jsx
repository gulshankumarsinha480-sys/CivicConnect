import React from "react";

const GeneralReportCTA = () => {
  return (
    <section className="py-12 bg-white text-center">
      <p className="text-gray-700 mb-4">
        Don&apos;t see your issue category? You can still report it using our general form.
      </p>
      <div className="mt-10">
          <a
            href="/report"
            className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
          >
            Start General Report
          </a>
        </div>
    </section>
  );
};

export default GeneralReportCTA;

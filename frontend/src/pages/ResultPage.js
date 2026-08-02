import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, AlertTriangle, ShieldCheck } from "lucide-react";
import ProbabilityChart from "../components/ProbabilityChart";
import "../App.css";

function ResultPage() {

  const location = useLocation();
  const navigate = useNavigate();

  // If page accessed directly without data
  if (!location.state) {
    navigate("/");
    return null;
  }

  const { prediction, confidence, probabilities, heatmap_url } = location.state;

  // -------------------------
  // COLOR LOGIC
  // -------------------------
  const isTumor = prediction !== "notumor";

  const getPredictionColor = () => {
    return isTumor ? "#ef4444" : "#10b981";
  };

  const getPredictionIcon = () => {
    return isTumor
      ? <AlertTriangle className="result-icon danger" size={32} />
      : <ShieldCheck className="result-icon safe" size={32} />;
  };

  const formattedConfidence = (confidence * 100).toFixed(2);

  return (

    <div className="max-w-5xl mx-auto space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100">

        <button
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium transition-colors"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={18} />
          New Scan
        </button>

        <h2 className="text-xl font-bold text-gray-800">
          Analysis Results
        </h2>

        <div className="w-24"></div>

      </div>


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* HEATMAP */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">

          <h3 className="text-lg font-semibold text-gray-800 mb-1">
            GradCAM Heatmap
          </h3>

          <p className="text-sm text-gray-500 mb-4">
            Red areas indicate regions the AI focused on
          </p>

          <div className="flex-1 bg-gray-50 rounded-lg flex items-center justify-center p-4 border border-gray-200">

            {heatmap_url ? (

              <img
                src={heatmap_url}
                alt="GradCAM Heatmap"
                className="max-w-full max-h-80 object-contain rounded"
              />

            ) : (

              <div className="text-gray-400 font-medium">
                Heatmap not available
              </div>

            )}

          </div>

        </div>


        {/* RIGHT PANEL */}
        <div className="space-y-6">

          {/* CLASSIFICATION */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

            <div
              className="flex items-center gap-4 p-4 rounded-lg border-2"
              style={{
                borderColor: getPredictionColor(),
                backgroundColor: `${getPredictionColor()}15`
              }}
            >

              <div style={{ color: getPredictionColor() }}>
                {getPredictionIcon()}
              </div>

              <div>
                <span className="text-sm font-medium text-gray-600">
                  Detected Classification
                </span>

                <p
                  className="text-2xl font-bold capitalize"
                  style={{ color: getPredictionColor() }}
                >
                  {prediction}
                </p>

              </div>

            </div>


            {/* CONFIDENCE */}
            <div className="mt-6">

              <div className="flex justify-between items-end mb-2">

                <span className="text-sm font-semibold text-gray-700">
                  AI Confidence
                </span>

                <span
                  className="text-lg font-bold"
                  style={{ color: getPredictionColor() }}
                >
                  {formattedConfidence}%
                </span>

              </div>

              <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">

                <div
                  className="h-2.5 rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: `${formattedConfidence}%`,
                    backgroundColor: getPredictionColor()
                  }}
                ></div>

              </div>

            </div>

          </div>


          {/* PROBABILITY CHART */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Probability Breakdown
            </h3>

            <div className="h-64">
              <ProbabilityChart probabilities={probabilities} />
            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default ResultPage;
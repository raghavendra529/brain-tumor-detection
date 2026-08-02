import React, { useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { UploadCloud, Image as ImageIcon, Loader2, FileWarning } from "lucide-react";
import "../App.css";

function UploadPage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [patientName, setPatientName] = useState("");
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type.startsWith('image/')) {
      handleValidFile(selectedFile);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile && droppedFile.type.startsWith('image/')) {
      handleValidFile(droppedFile);
    } else {
      alert("Please upload an image file (e.g., JPEG, PNG)");
    }
  };

  const handleValidFile = (file) => {
    setFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const clearFile = (e) => {
    e.stopPropagation();
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const detectTumor = async () => {
    setError(null);
    if (!file) {
      setError("Please upload an MRI scan first");
      return;
    }
    if (!patientName.trim()) {
      setError("Please enter the patient's name");
      return;
    }

    setIsLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://127.0.0.1:8000/predict", formData);
      
      // Save to local storage for dynamic reports
      const newScan = {
        id: `REP-${Math.floor(1000 + Math.random() * 9000)}`,
        date: new Date().toISOString().split('T')[0],
        patientName: patientName,
        prediction: res.data.prediction,
        confidence: (res.data.confidence * 100).toFixed(1),
        probabilities: res.data.probabilities,
        heatmap_url: res.data.heatmap_url
      };

      const existingHistory = JSON.parse(localStorage.getItem('scan_history') || '[]');
      localStorage.setItem('scan_history', JSON.stringify([newScan, ...existingHistory]));

      navigate("/result", {
        state: res.data // pass the whole response, including probabilities & heatmap URL
      });
    } catch (err) {
      console.error(err);
      setError("Analysis failed. Please ensure the backend server is running and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">MRI Scan Analysis</h1>
        <p className="text-gray-600">Upload a patient's MRI scan for instant AI-powered tumor detection.</p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
        <label className="block text-sm font-medium text-gray-700">Patient Full Name</label>
        <input 
          type="text"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          placeholder="Enter patient name (e.g. John Doe)"
          className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
      </div>

      <div 
        className={`relative border-2 border-dashed rounded-xl p-12 transition-all duration-200 ease-in-out text-center cursor-pointer ${
          isDragging ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-blue-400 bg-white"
        } ${preview ? "border-solid! p-4!" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !preview && fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          hidden 
        />

        {preview ? (
          <div className="relative rounded-lg overflow-hidden group">
            <img src={preview} alt="MRI Scan Preview" className="w-full max-h-96 object-contain bg-gray-900 rounded-lg" />
            <button 
              className="absolute top-4 right-4 bg-white/90 text-red-600 p-2 rounded-lg shadow-sm hover:bg-white hover:text-red-700 transition-colors flex items-center gap-2 opacity-0 group-hover:opacity-100"
              onClick={clearFile}
            >
              <FileWarning size={18} /> <span className="text-sm font-medium">Remove</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="bg-blue-50 text-blue-600 p-4 rounded-full">
              <UploadCloud size={40} />
            </div>
            <div>
              <h3 className="text-lg text-gray-800 font-medium font-semibold mb-1">Drag & drop your MRI scan</h3>
              <p className="text-gray-500 text-sm">or click to browse from your computer</p>
            </div>
            <span className="text-xs text-gray-400 mt-4 rounded-full bg-gray-100 px-3 py-1">Supports JPG, PNG</span>
          </div>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-lg border border-red-100 transition-all">
          <FileWarning size={18} />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      <div className="flex justify-center">
        <button
          className={`flex items-center gap-2 px-8 py-3 rounded-lg font-medium text-white transition-all shadow-sm ${
            !file || isLoading ? "bg-blue-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 hover:shadow"
          }`}
          onClick={detectTumor}
          disabled={!file || isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Analyzing Scan...
            </>
          ) : (
            <>
              <ImageIcon size={20} />
              Start Analysis
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default UploadPage;
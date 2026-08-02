import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, FileText, Calendar, ShieldCheck, AlertTriangle, Trash2 } from 'lucide-react';
import { jsPDF } from 'jspdf';

const Reports = () => {
  const [reports, setReports] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('scan_history') || '[]');
    setReports(history);
  }, []);

  const deleteReport = (id) => {
    const updated = reports.filter(r => r.id !== id);
    setReports(updated);
    localStorage.setItem('scan_history', JSON.stringify(updated));
  };

  const downloadPDF = (report) => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(22);
    doc.setTextColor(26, 115, 232); // Blue-600
    doc.text("NeuroScan AI - Medical Report", 20, 30);
    
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, 40);
    
    // Patient Info
    doc.setDrawColor(200, 200, 200);
    doc.line(20, 45, 190, 45);
    
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("Patient Information", 20, 55);
    
    doc.setFontSize(12);
    doc.text(`Name: ${report.patientName}`, 25, 65);
    doc.text(`Report ID: ${report.id}`, 25, 75);
    doc.text(`Scan Date: ${report.date}`, 25, 85);
    
    // Results
    doc.setFontSize(14);
    doc.text("Analysis Results", 20, 100);
    
    doc.setFontSize(12);
    doc.text(`Prediction: ${report.prediction.toUpperCase()}`, 25, 110);
    doc.text(`AI Confidence: ${report.confidence}%`, 25, 120);

    // Dynamic Medical Guidance Data
    const guidance = {
      glioma: {
        precautions: ["• Monitor intracranial pressure signs.", "• Avoid sudden altitude changes.", "• Report new seizures immediately."],
        medications: ["• Dexamethasone (edema management).", "• Levetiracetam (seizure prevention).", "• Clinical trials/Chemo as advised."],
        diet: ["• Low-carb, ketogenic-influenced diet.", "• High antioxidant foods (berries, greens).", "• Limit processed sugars."],
        care: ["• MRI follow-up every 3 months.", "• Speech/Occupational therapy.", "• Consult Neuro-Oncology."]
      },
      meningioma: {
        precautions: ["• Regular vision/hearing checks.", "• Monitor focal deficits.", "• Fall-safe environment."],
        medications: ["• Corticosteroids (for edema).", "• Pain management for headaches.", "• Hormonal therapy if applicable."],
        diet: ["• Anti-inflammatory (Mediterranean).", "• Omega-3 rich foods (fish, walnuts).", "• Daily hydration (2+ liters)."],
        care: ["• Semi-annual imaging monitoring.", "• Stress management techniques.", "• Consult Neurosurgeon."]
      },
      pituitary: {
        precautions: ["• Peripheral vision field tests.", "• Monitor hormonal imbalances.", "• Limit physical strain."],
        medications: ["• Dopamine agonists (if applicable).", "• Hormone replacement therapy.", "• Specialized pituitary meds."],
        diet: ["• Low-sodium meals.", "• Balanced lean proteins.", "• High whole-grain intake."],
        care: ["• Endocrinology coordination.", "• Regular pituitary blood panels.", "• Visual field mapping twice yearly."]
      },
      notumor: {
        precautions: ["• Regular general health check-ups.", "• Awareness of neuro-symptoms."],
        medications: ["• No specific neuro-meds indicated."],
        diet: ["• General brain-healthy (MIND diet).", "• Rich in Folate and Vitamin B12."],
        care: ["• Preventive lifestyle & exercise.", "• Routine physical and neuro-screenings."]
      }
    };

    const info = guidance[report.prediction.toLowerCase()] || guidance.notumor;
    let y = 140;

    // Precautions
    doc.setFontSize(14);
    doc.setTextColor(26, 115, 232);
    doc.text("Safety Precautions", 20, y);
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    info.precautions.forEach((p, idx) => {
      doc.text(p, 25, y + 10 + (idx * 7));
    });
    y += 40;

    // Medications
    doc.setFontSize(14);
    doc.setTextColor(26, 115, 232);
    doc.text("Medication Guidance", 20, y);
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    info.medications.forEach((m, idx) => {
      doc.text(m, 25, y + 10 + (idx * 7));
    });
    y += 40;

    // Dietary Plan
    doc.setFontSize(14);
    doc.setTextColor(26, 115, 232);
    doc.text("Patient Dietary Plan", 20, y);
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    info.diet.forEach((d, idx) => {
      doc.text(d, 25, y + 10 + (idx * 7));
    });
    y += 40;

    // General Care
    doc.setFontSize(14);
    doc.setTextColor(26, 115, 232);
    doc.text("Recommended Care & Known Symptoms", 20, y);
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    info.care.forEach((c, idx) => {
      doc.text(c, 25, y + 10 + (idx * 7));
    });

    // Disclaimer
    doc.setFontSize(9);
    doc.setTextColor(150, 150, 150);
    doc.text("IMPORTANT NOTICE: This is an AI-generated report for educational/screening purposes only.", 20, 255);
    doc.text("Consult a certified Neurospecialist before taking any medications or making medical decisions.", 20, 260);
    doc.text("The AI confidence level reflects mathematical probability, not clinical certainty.", 20, 265);
    
    doc.save(`Report_${report.id}_${report.patientName.replace(/\s+/g, '_')}.pdf`);
  };

  const exportAll = () => {
    if (reports.length === 0) return;
    const doc = new jsPDF();
    doc.text("NeuroScan AI - Full Scan History", 20, 20);
    let y = 30;
    reports.forEach((r, i) => {
      doc.text(`${i+1}. ${r.id} - ${r.patientName}: ${r.prediction} (${r.confidence}%)`, 20, y);
      y += 10;
    });
    doc.save("Full_Scan_History.pdf");
  };
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Diagnostic Reports</h2>
          <p className="text-gray-500 mt-1">View and manage previous MRI scan analysis results.</p>
        </div>
        <button 
          onClick={exportAll}
          className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-medium hover:bg-blue-100 transition-colors"
        >
          <Download size={18} /> Export All
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm">
                <th className="p-4 font-medium">Report ID</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Patient Name</th>
                <th className="p-4 font-medium">Diagnosis</th>
                <th className="p-4 font-medium">Confidence</th>
                <th className="p-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {reports.length > 0 ? reports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-2 text-gray-700 font-medium">
                      <FileText size={16} className="text-blue-500" /> {report.id}
                    </div>
                  </td>
                  <td className="p-4 text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-gray-400" /> {report.date}
                    </div>
                  </td>
                  <td className="p-4 text-gray-800 font-medium">
                    <button 
                      onClick={() => navigate("/result", { 
                        state: { 
                          prediction: report.prediction, 
                          confidence: report.confidence / 100, // Re-normalize for ResultPage
                          probabilities: report.probabilities, 
                          heatmap_url: report.heatmap_url 
                        } 
                      })}
                      className="hover:text-blue-600 hover:underline transition-all text-left"
                    >
                      {report.patientName}
                    </button>
                  </td>
                  <td className="p-4">
                    <span 
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
                        report.prediction === 'notumor' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                          : 'bg-red-50 text-red-700 border border-red-100'
                      }`}
                    >
                      {report.prediction === 'notumor' ? <ShieldCheck size={14} /> : <AlertTriangle size={14} />}
                      {report.prediction === 'notumor' ? 'No Tumor' : report.prediction}
                    </span>
                  </td>
                  <td className="p-4 text-gray-600">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${report.prediction === 'notumor' ? 'bg-emerald-500' : 'bg-red-500'}`}
                          style={{ width: `${report.confidence}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium">{report.confidence}%</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-3">
                      <button 
                        onClick={() => downloadPDF(report)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1"
                      >
                        <Download size={16} /> PDF
                      </button>
                      <button 
                        onClick={() => deleteReport(report.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6" className="p-12 text-center text-gray-400">
                    <div className="flex flex-col items-center gap-2">
                      <FileText size={48} className="opacity-20" />
                      <p>No scan results found. Start by analyzing a new MRI scan.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <span>Showing 1 to 5 of 24 entries</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-gray-200 rounded text-gray-400 cursor-not-allowed">Previous</button>
            <button className="px-3 py-1 bg-blue-50 text-blue-600 border border-blue-100 rounded font-medium">1</button>
            <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">3</button>
            <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
import React, { useState } from 'react';
import { HelpCircle, Mail, Phone, MessageSquare, ExternalLink, ChevronRight, Star } from 'lucide-react';
import { jsPDF } from 'jspdf';
import ChatWidget from '../components/ChatWidget';

const Support = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const downloadManual = () => {
    const doc = new jsPDF();
    const primaryColor = [26, 115, 232]; // Blue-600
    
    // Header
    doc.setFillColor(...primaryColor);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("NeuroScan AI", 20, 20);
    doc.setFontSize(14);
    doc.setFont("helvetica", "normal");
    doc.text("System Operational Manual & Care Guide", 20, 30);

    // 1. System Overview
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("1. System Overview", 20, 55);
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    const overviewText = "NeuroScan AI is an advanced diagnostic assistant using deep learning to identify brain tumors from MRI scans. It provides high-accuracy predictions and Grad-CAM visualizations for explainability.";
    doc.text(doc.splitTextToSize(overviewText, 170), 20, 65);

    // 2. How to Use
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("2. Operational Instructions", 20, 85);
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text("• Upload MRI scans in JPEG or PNG format.", 25, 95);
    doc.text("• Ensure the patient name is correctly entered for record matching.", 25, 102);
    doc.text("• View results in the 'Reports' dashboard for historical tracking.", 25, 109);

    // 3. Understanding Your Findings
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("3. Medical Guidance by Finding", 20, 125);
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    
    // Glioma
    doc.setFont("helvetica", "bold");
    doc.text("Glioma:", 25, 135);
    doc.setFont("helvetica", "normal");
    doc.text("Precautions: Increase ICP monitoring; Medications: Dexamethasone, Chemo.", 30, 142);
    
    // Meningioma
    doc.setFont("helvetica", "bold");
    doc.text("Meningioma:", 25, 152);
    doc.setFont("helvetica", "normal");
    doc.text("Precautions: Regular vision field checks; Medications: Steroids (for edema).", 30, 159);

    // Pituitary
    doc.setFont("helvetica", "bold");
    doc.text("Pituitary:", 25, 169);
    doc.setFont("helvetica", "normal");
    doc.text("Precautions: Hormonal monitoring; Medications: Dopamine agonists.", 30, 176);

    // 4. Comprehensive Dietary & Care Guidelines
    doc.setFillColor(248, 249, 250);
    doc.rect(15, 185, 180, 75, 'F');
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("4. Comprehensive Care & Diet Plan", 20, 200);
    
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("General Diet Guidelines:", 25, 210);
    doc.setFont("helvetica", "normal");
    doc.text("• Mediterranean style diet (high fiber, healthy fats like olive oil).", 30, 217);
    doc.text("• Hydration: Maintain intake of 8-10 glasses of water daily.", 30, 224);

    doc.setFont("helvetica", "bold");
    doc.text("Essential Care:", 25, 234);
    doc.setFont("helvetica", "normal");
    doc.text("• Rest: Prioritize 7-9 hours of deep, restorative sleep.", 30, 241);
    doc.text("• Follow-up: Coordinate with Neuro-Oncology or Neurosurgery specialists.", 30, 248);

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text("DISCLAIMER: This manual is for informational purposes only and does not substitute professional medical advice.", 20, 275);
    doc.text("NeuroScan AI Support: support@neuroscan-ai.com | Copyright © 2026", 20, 282);

    doc.save("NeuroScan_System_Manual.pdf");
  };
  const faqs = [
    {
      question: "How accurate is the AI detection?",
      answer: "Our AI model is trained on thousands of validated MRI scans and currently achieves over 95% accuracy. However, results should always be reviewed by a medical professional."
    },
    {
      question: "What image formats are supported?",
      answer: "The system supports standard image formats including JPEG and PNG. DICOM support is currently in development."
    },
    {
      question: "How long does the analysis take?",
      answer: "Typically, the AI performs a complete analysis including heatmap generation in less than 5 seconds."
    },
    {
      question: "Is my medical data secure?",
      answer: "Yes, we use industry-standard encryption for all data transmissions, and images are not stored long-term without patient consent."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
        <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <HelpCircle className="text-blue-600" size={32} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">How can we help?</h2>
        <p className="text-gray-500 max-w-lg mx-auto">
          Need help using the Brain Tumor Detection System? Browse our FAQs or contact our technical support team.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <h4 className="font-semibold text-gray-800 mb-2 flex items-start gap-2">
                   <ChevronRight className="mt-1 text-blue-500 shrink-0" size={16} />
                   {faq.question}
                </h4>
                <p className="text-sm text-gray-600 pl-6">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            Technical Support
          </h3>
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden text-sm">
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Email Support</p>
                  <p className="font-medium text-gray-800">support@neuroscan-ai.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Phone (Emergency)</p>
                  <p className="font-medium text-gray-800">+1 (800) 555-0123</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-orange-50 p-2 rounded-lg text-orange-600">
                  <MessageSquare size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-gray-500 text-xs">AI Assistant</p>
                      <p className="font-medium text-gray-800">NeuroScan AI Bot</p>
                    </div>
                    <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">NEW</span>
                  </div>
                  <button 
                    onClick={() => setIsChatOpen(true)}
                    className="mt-2 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-600 text-white py-2 rounded-lg font-bold text-xs hover:shadow-lg transition-all active:scale-95"
                  >
                    <Star size={14} /> Launch AI Chat
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-4 border-t border-gray-100 text-center">
              <button className="text-blue-600 font-medium inline-flex items-center gap-1 hover:underline">
                Visit Developer Documentation <ExternalLink size={14} />
              </button>
            </div>
          </div>

          <div className="bg-blue-600 rounded-xl p-6 text-white text-sm">
             <h4 className="font-bold mb-2">System Manual</h4>
             <p className="text-blue-100 mb-4 text-xs">Download the comprehensive user manual for detailed operational instructions.</p>
             <button 
                onClick={downloadManual}
                className="bg-white text-blue-600 px-4 py-2 rounded-lg font-bold w-full hover:bg-blue-50 transition-colors"
             >
                Download PDF Manual
             </button>
          </div>
        </div>
      </div>
      <ChatWidget isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
};

export default Support;
import React, { useState, useEffect } from 'react';
import { Activity, Heart, Brain, ClipboardCheck, Sparkles, FileWarning } from 'lucide-react';

const Insights = () => {
  const [latestScan, setLatestScan] = useState(null);

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('scan_history') || '[]');
    if (history.length > 0) {
      setLatestScan(history[0]);
    }
  }, []);

  const INSIGHTS_MAP = {
    notumor: {
      predictionText: "Negative (Healthy)",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      specialists: [
        "Primary Care Physician: Maintain routine annual checkups.",
        "Radiologist: Clinical correlation with any persistent symptoms.",
        "Wellness Coach: Focus on preventative health and nutrition."
      ],
      healthTips: [
        "Preventative Screening: Maintain annual follow-ups if high-risk factors exist.",
        "Hydration: Essential for maintaining cognitive processing speed.",
        "Sleep Hygiene: Aim for consistent 7-9 hours to support brain detox pathways.",
        "Stress Management: Practice meditation to lower cortisol levels."
      ],
      lifestyle: [
        "Anti-inflammatory Diet: Focus on Omega-3 fatty acids (fish, walnuts).",
        "Physical Activity: 150 minutes of moderate exercise per week.",
        "Limit Neurotoxins: Minimize alcohol and processed sugar consumption.",
        "Social Connectivity: Regular mental stimulation through social interaction."
      ]
    },
    glioma: {
      predictionText: "Positive (Glioma detected)",
      color: "text-red-600",
      bgColor: "bg-red-50",
      specialists: [
        "Neuro-oncologist: IMMEDIATE consultation for tumor grading and management.",
        "Neurosurgeon: Discussion of surgical resection or biopsy pathways.",
        "Radiation Oncologist: Exploration of targeted therapy cycles."
      ],
      healthTips: [
        "Seizure Awareness: Monitor for focal twitching or unexpected sensory gaps.",
        "Cognitive Preservation: Engage in low-stress mental exercises.",
        "Symptom Journaling: Track headaches, fatigue levels, and medication efficacy.",
        "Nutrient Density: Focus on high-protein intake to support tissue recovery."
      ],
      lifestyle: [
        "Reduced Strain: Avoid heavy lifting or intense cardiovascular exertion.",
        "Assisted Living: Discuss safety measures at home with family caregivers.",
        "Rest Intervals: Implement scheduled daytime rest periods to combat fatigue.",
        "Support Networks: Join specialized neuro-oncology support groups."
      ]
    },
    meningioma: {
      predictionText: "Positive (Meningioma detected)",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      specialists: [
        "Neurosurgeon: Consultation on focal pressure and removal urgency.",
        "Neurologist: Management of seizure risks or focal neurological deficits.",
        "Ophthalmologist: Baseline visual field testing if located near optic nerves."
      ],
      healthTips: [
        "Balance Monitoring: Track any dizziness or sudden coordination changes.",
        "Vision Checks: Prompt report of any blurred vision or peripheral loss.",
        "Headache Tracking: Monitor morning headaches specifically.",
        "Memory Aids: Utilize digital tools if mild cognitive shifts occur."
      ],
      lifestyle: [
        "Low Sodium: Manage systemic inflammation and fluid retention.",
        "Consistent Routine: Stable sleep/wake cycles to regulate brain pressure.",
        "Observation: The 'Watchful Waiting' approach requires strict MRI adherence.",
        "Safety: Ensure pathways at home are clear to prevent falls if balance is affected."
      ]
    },
    pituitary: {
      predictionText: "Positive (Pituitary tumor detected)",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      specialists: [
        "Endocrinologist: Critical for hormone production and balance management.",
        "Neurosurgeon: Specialist for transsphenoidal surgical pathways.",
        "Neuro-ophthalmologist: Detailed visual field and optic nerve assessment."
      ],
      healthTips: [
        "Hormone Tracking: Monitor weight, mood, and appetite changes closely.",
        "Visual Field Testing: Priority check for 'tunnel vision' symptoms.",
        "Fluid Balance: Monitor thirst and urination patterns for D.I. signs.",
        "Metabolic Checks: Regular blood sugar and electrolyte monitoring."
      ],
      lifestyle: [
        "Stress Regulation: Minimize high-cortisol environments.",
        "Hormone-Friendly Diet: Balanced macronutrients to support glandular health.",
        "Frequent Labs: Prepare for consistent quarterly bloodwork schedules.",
        "Vision Safety: Ensure adequate lighting to compensate for potential sight gaps."
      ]
    }
  };

  const currentData = latestScan ? INSIGHTS_MAP[latestScan.prediction] : null;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Treatment & Recovery Insights</h2>
          <p className="text-blue-100 max-w-2xl text-lg">
            Personalized guidance, specialist referrals, and recovery mapping based on your specific scan results.
          </p>
        </div>
        <Sparkles className="absolute right-8 bottom-4 text-white/10 w-48 h-48 -rotate-12" />
      </div>

      {latestScan ? (
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 bg-blue-50/10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-gray-100 pb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">Analysis for {latestScan.patientName}</h3>
              <p className="text-sm text-gray-500">Based on analysis Dated: {latestScan.date}</p>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-1">Diagnosis Status</span>
              <span className={`text-xl font-bold capitalize ${currentData.color}`}>{currentData.predictionText}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
              <h4 className="flex items-center gap-2 font-bold text-gray-800 mb-4 text-sm">
                <ClipboardCheck size={18} className="text-blue-600" /> Specialists
              </h4>
              <ul className="space-y-3">
                {currentData.specialists.map((item, i) => (
                  <li key={i} className="flex gap-3 text-xs text-gray-600 leading-relaxed">
                    <div className="h-1 w-3 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
              <h4 className="flex items-center gap-2 font-bold text-gray-800 mb-4 text-sm">
                <Brain size={18} className="text-purple-600" /> Brain Health Tips
              </h4>
              <ul className="space-y-3">
                {currentData.healthTips.map((item, i) => (
                  <li key={i} className="flex gap-3 text-xs text-gray-600 leading-relaxed">
                    <div className="h-1 w-3 rounded-full bg-purple-400 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
              <h4 className="flex items-center gap-2 font-bold text-gray-800 mb-4 text-sm">
                <Heart size={18} className="text-red-500" /> Lifestyle Adjustments
              </h4>
              <ul className="space-y-3">
                {currentData.lifestyle.map((item, i) => (
                  <li key={i} className="flex gap-3 text-xs text-gray-600 leading-relaxed">
                    <div className="h-1 w-3 rounded-full bg-red-400 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-amber-50 rounded-xl border border-amber-100">
              <h4 className="flex items-center gap-2 font-bold text-amber-800 mb-3 text-sm">
                <FileWarning size={18} /> Medical Advice Disclaimer
              </h4>
              <p className="text-xs text-amber-700 leading-relaxed">
                This AI prediction is for educational and screening assistance only. It is not an alternative to professional medical diagnosis. Please consult a qualified neurospecialist immediately for clinical evaluation.
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-800 mb-4 text-sm">AI Verification Metric</h4>
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-medium text-gray-600">Confidence Score</span>
                <span className="text-lg font-bold text-blue-600">{latestScan.confidence}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${latestScan.confidence}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl p-16 shadow-sm border border-gray-100 text-center">
          <Activity className="mx-auto text-gray-200 w-20 h-20 mb-6" />
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Patient History Required</h3>
          <p className="text-gray-500 max-w-sm mx-auto">
            Please perform an MRI Scan Analysis first. Once data is available, your personalized treatment and recovery path will appear here.
          </p>
          <button className="mt-8 bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md">
            Go to Scan Center
          </button>
        </div>
      )}
    </div>
  );
};

export default Insights;
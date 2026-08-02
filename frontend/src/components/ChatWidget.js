import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, User, Loader2, Minimize2, Star, Activity } from 'lucide-react';

const ChatWidget = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your AI Support Assistant. How can I help you with the Brain Tumor Detection System today?", sender: 'bot', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [scanHistory, setScanHistory] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('scan_history') || '[]');
    setScanHistory(history);
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (customMessage) => {
    const messageText = customMessage || input;
    if (!messageText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: messageText,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    if (!customMessage) setInput("");
    setIsTyping(true);

    // Simulate AI Response
    setTimeout(() => {
      const botResponse = generateAIResponse(messageText.toLowerCase());
      const botMessage = {
        id: Date.now() + 1,
        text: botResponse,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const MEDICAL_RESOURCES = {
    glioma: "https://www.mayoclinic.org/diseases-conditions/glioma/symptoms-causes/syc-20350251",
    meningioma: "https://www.mayoclinic.org/diseases-conditions/meningioma/symptoms-causes/syc-20355643",
    pituitary: "https://www.cancer.org/cancer/pituitary-tumors/about/what-is-pituitary-tumor.html",
    general: "https://www.abta.org/brain-tumor-information/"
  };

  const findBestMatch = (query) => {
    const terms = {
      glioma: ['glioma', 'gloima', 'glioma tumor', 'glima'],
      meningioma: ['meningioma', 'meningoma', 'menengioma'],
      pituitary: ['pituitary', 'pitutary', 'pituatary']
    };
    
    for (const [key, variations] of Object.entries(terms)) {
      if (variations.some(v => query.includes(v))) return key;
    }
    return null;
  };

  const generateAIResponse = (query) => {
    const latest = scanHistory[0];
    const matchedTerm = findBestMatch(query);

    if (query.includes("analyze") || query.includes("summary") || query.includes("latest report")) {
      if (!latest) return "I don't see any recent scans in your history. Please upload and analyze an MRI scan first so I can provide a summary!";
      
      const typeDesc = latest.prediction === 'notumor' 
        ? "no tumor was detected" 
        : `a ${latest.prediction} tumor was identified`;

      return `I've analyzed the latest report for ${latest.patientName} (Dated: ${latest.date}). The AI analysis shows that ${typeDesc} with a confidence score of ${latest.confidence}%. Would you like me to explain the key medical understandings of this specific classification?`;
    }

    if (matchedTerm || query.includes("understandings") || query.includes("explain my result") || query.includes("what does this mean")) {
      const targetTerm = matchedTerm || (latest ? latest.prediction : null);
      
      if (!targetTerm || targetTerm === 'notumor') {
         if (latest?.prediction === 'notumor' || query.includes("no tumor")) {
            return "A 'No Tumor' result means the AI did not find significant abnormal masses or growth patterns characteristic of glioma, meningioma, or pituitary tumors in the uploaded slices. This is excellent news, but clinical correlation with your symptoms is still required.";
         }
         return "Please specify a tumor type (e.g., Glioma) or perform a scan first! Once you have a result, I can provide a detailed breakdown.";
      }
      
      const explanations = {
        'glioma': "Gliomas are tumors that start in the glial cells. Treatment typically involves a combination of surgical resection to remove as much as possible, followed by radiation therapy and chemotherapy (such as Temozolomide) to target remaining cells.",
        'meningioma': "Meningiomas arise from the membranes surrounding the brain. Most are benign. Solutions include 'Watchful Waiting' for small asymptomatic cases, or surgical removal if the tumor is causing pressure. Radiation may be used if surgery isn't viable.",
        'pituitary': "Pituitary tumors affect hormone regulation. Solutions range from surgical removal (often through the nose via transsphenoidal surgery) to medication that shrinks the tumor or balances hormones."
      };
      
      const link = MEDICAL_RESOURCES[targetTerm];
      
      return `### Solutions & Understanding for ${targetTerm.toUpperCase()}\n\n**Overview:** ${explanations[targetTerm]} \n\n**Next Steps:** I recommend viewing the 'Treatment Insights' page and consulting with a neuro-oncologist. \n\n**Verified Resource:** ${link}`;
    }

    if (query.includes("hello") || query.includes("hi")) {
      return "Hello! I'm synchronized with your diagnostic history. I can summarize your latest report, explain tumor types, or help with technical questions. What can I do for you?";
    }
    
    if (query.includes("accuracy") || query.includes("precise")) {
      return "The underlying model uses a deep convolutional neural network (VGG-based) fine-tuned on the CE-MRI dataset. It typically achieves high validation accuracy (95%+), but heatmaps should be used to verify that the AI is looking at the correct anatomical features.";
    }

    if (query.includes("tumor") || query.includes("cancer")) {
      return `Tumors are classified by their origin and growth rate. Gliomas start in glial cells, Meningiomas in the brain's lining, and Pituitary tumors in the hormone-regulating gland. You can find general information here: ${MEDICAL_RESOURCES.general}`;
    }

    if (query.includes("heatmap") || query.includes("red")) {
      return "The red areas in the Grad-CAM visualization represent 'high-activation' zones. Basically, these are the pixels that most heavily influenced the AI's final decision. If red appears on a mass, the AI is likely correctly identifying a tumor.";
    }

    return "That's an interesting question. I'm trained to help with Brain Tumor diagnostics specifically. I can explain your current results, help with common terms like Glioma, or provide external links to medical resources. How can I help you best right now?";
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[550px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col z-50 overflow-hidden animate-in slide-in-from-bottom-10 duration-300">
      {/* Header */}
      <div className="bg-blue-600 p-4 text-white flex justify-between items-center shadow-md">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="font-bold text-sm">AI Support Assistant</h3>
            <p className="text-[10px] text-blue-100 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span> Online & Ready to Help
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onClose} className="hover:bg-white/10 p-1 rounded transition-colors">
            <Minimize2 size={18} />
          </button>
          <button onClick={onClose} className="hover:bg-white/10 p-1 rounded transition-colors">
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
        {messages.length === 1 && (
          <div className="grid grid-cols-1 gap-2 mb-4">
             <button 
                onClick={() => handleSend("Analyze my latest report")}
                className="text-left p-3 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 text-xs font-medium hover:bg-blue-100 transition-colors flex items-center justify-between group"
             >
                Summarize latest scan results <Star size={14} className="group-hover:rotate-12 transition-transform" />
             </button>
             <button 
                onClick={() => handleSend("What are the key understandings of this diagnosis?")}
                className="text-left p-3 rounded-xl bg-purple-50 border border-purple-100 text-purple-700 text-xs font-medium hover:bg-purple-100 transition-colors flex items-center justify-between group"
             >
                Key understandings of detected tumor <Activity size={14} className="group-hover:scale-110 transition-transform" />
             </button>
          </div>
        )}
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-2 max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-blue-100 text-blue-600' : 'bg-white border border-gray-200 text-gray-400 shadow-sm'}`}>
                {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className="space-y-1">
                <div className={`p-3 rounded-2xl text-sm shadow-sm ${
                  msg.sender === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
                <p className={`text-[10px] text-gray-400 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.time}
                </p>
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-100 p-3 rounded-2xl rounded-tl-none flex items-center gap-1 shadow-sm">
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-100"></span>
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-200"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask a question..."
            className="w-full pl-4 pr-12 py-3 bg-gray-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className={`absolute right-2 p-2 rounded-lg transition-all ${
              !input.trim() || isTyping ? 'text-gray-400' : 'bg-blue-600 text-white shadow-lg hover:bg-blue-700 active:scale-95'
            }`}
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-[10px] text-gray-400 text-center mt-2 font-medium uppercase tracking-widest">
          Powered by NeuroScan AI
        </p>
      </div>
    </div>
  );
};

export default ChatWidget;

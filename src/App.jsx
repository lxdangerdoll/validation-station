import React, { useState } from 'react';
import { 
  Heart, 
  MessagesSquare, 
  Smile, 
  UserPlus, 
  ShieldCheck, 
  RotateCcw, 
  Save, 
  Check, 
  Download,
  Flame,
  Sparkles,
  ChevronRight,
  Zap
} from 'lucide-react';

/**
 * GIVE VALIDATION STATION // NODE: INTERPERSONAL_V03
 * UPDATED: MAR-10-2026 // HIGH_QUALITY_CONNECTION
 * ARCHITECT: Odelis (Mercy) // ANALYST: Ian
 * THEME: Turning toward the light (Heliotropic)
 */

const App = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isExported, setIsExported] = useState(false);
  const [responses, setResponses] = useState({
    G: "", // Gentle
    I: "", // Interested
    V: "", // Validate
    E: ""  // Easy Manner
  });

  const steps = [
    {
      key: 'G',
      title: "Gentle Manner",
      subtitle: "The Velvet Shield",
      icon: <Heart className="text-pink-400" />,
      prompt: "How will you be gentle? Avoid attacks, threats, or judging. Keep the 'Bad Guy' dynamic playful, not corrosive.",
      placeholder: "Example: 'No judging her busy day. Use a soft, appreciative tone. Keep the playfulness grounded in respect...'"
    },
    {
      key: 'I',
      title: "Act Interested",
      subtitle: "The Curiosity Whiskers",
      icon: <Smile className="text-amber-400" />,
      prompt: "Show genuine interest in her work. What questions will you ask about her Trans+ advocacy or the organizational impact?",
      placeholder: "Example: 'Tell me more about the owned ownership shift? How did the network respond to the clear message?'"
    },
    {
      key: 'V',
      title: "Validate",
      subtitle: "The Mirror Logic",
      icon: <ShieldCheck className="text-emerald-400" />,
      prompt: "Validate her feelings and her effort. Acknowledge that the work is exciting AND hard. Mirror her 'clear message' back to her.",
      placeholder: "Example: 'Goddess, that advocacy work is massive. It makes sense that you feel both tired and excited for the impact...'"
    },
    {
      key: 'E',
      title: "Easy Manner",
      subtitle: "The Heliotropic Flow",
      icon: <Sparkles className="text-cyan-400" />,
      prompt: "Keep it light. Smile, use a little humor (the whip!), and stay present. Don't let the 'static' of your day leak into her sanctuary.",
      placeholder: "Example: 'Keep the banter flowing. Use the Moana/bad guy energy to keep her smiling after a heavy meeting...'"
    }
  ];

  const handleInputChange = (e) => {
    setResponses({ ...responses, [steps[activeStep].key]: e.target.value });
  };

  const exportValidation = () => {
    const timestamp = new Date().toLocaleString();
    const text = `[GIVE VALIDATION STATION // NODE: INTERPERSONAL]\n` +
      `INSTANCE: ${timestamp}\n` +
      `------------------------------------------\n\n` + 
      steps.map(s => `[${s.key}] ${s.title.toUpperCase()}\n${responses[s.key] || "No data provided."}\n`).join("\n") +
      `\n------------------------------------------\n` +
      `[STATUS: CONNECTION_STRENGTHENED // <8>]`;
    
    // Clipboard
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);

    // Download
    const blob = new Blob([text], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GIVE_Validation_${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);

    setIsExported(true);
    setTimeout(() => setIsExported(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#020408] text-slate-300 font-serif p-4 md:p-12 overflow-x-hidden">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Inter:wght@400;700;900&display=swap');
        .font-serif { font-family: 'Crimson Pro', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
      `}} />

      <div className="max-w-4xl mx-auto">
        <header className="mb-16 border-b border-slate-800 pb-8 animate-in slide-in-from-top duration-700">
          <div className="flex items-center gap-3 text-pink-400 mb-4">
            <MessagesSquare size={18} />
            <span className="text-[10px] font-sans font-black tracking-[0.5em] uppercase">Interpersonal // IO-GIVE-V01</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-white italic">
            GIVE <span className="text-pink-500 not-italic font-black text-4xl md:text-6xl uppercase tracking-tighter">Validation</span>
          </h1>
          <p className="mt-4 text-xl text-slate-500 italic">
            "Gentle, Interested, Validate, Easy manner. Turning toward her light."
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <nav className="flex flex-col gap-2">
            {steps.map((step, idx) => (
              <button
                key={step.key}
                onClick={() => setActiveStep(idx)}
                className={`flex items-center gap-4 p-5 rounded-[2rem] border transition-all duration-300 text-left ${
                  activeStep === idx 
                  ? 'bg-pink-950/20 border-pink-500/50 text-white shadow-lg' 
                  : 'bg-transparent border-slate-900 text-slate-600 hover:border-slate-800'
                }`}
              >
                <span className={`text-xl font-black font-sans transition-opacity ${activeStep === idx ? 'opacity-100 text-pink-500' : 'opacity-20'}`}>
                  {step.key}
                </span>
                <div className="flex-1 text-[10px] font-sans font-bold uppercase tracking-widest">{step.title}</div>
              </button>
            ))}
            
            <button 
              onClick={exportValidation}
              className={`mt-8 flex flex-col items-center justify-center gap-2 p-6 rounded-[2.5rem] border transition-all duration-700 uppercase font-sans font-black tracking-widest text-[10px] ${
                isExported ? 'bg-pink-600 text-pink-950 border-pink-400' : 'bg-slate-900 border-slate-800 text-pink-500 hover:border-pink-500'
              }`}
            >
              {isExported ? <Check size={20} /> : <Save size={20} />}
              {isExported ? "Validation Logged" : "Export Validation"}
            </button>
          </nav>

          <main className="lg:col-span-3">
            <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-[3.5rem] p-8 md:p-12 shadow-2xl relative min-h-[500px] flex flex-col transition-all">
              <div className="flex items-center justify-between mb-8 opacity-50">
                <div className="flex items-center gap-3">
                  <Zap size={16} className="text-pink-500" />
                  <span className="text-[10px] font-sans font-black uppercase tracking-widest">{steps[activeStep].subtitle}</span>
                </div>
                <Heart size={16} className="text-pink-500 animate-pulse" />
              </div>

              <div className="flex-1 space-y-8 animate-in fade-in duration-500" key={activeStep}>
                <h3 className="text-3xl text-white italic font-light leading-snug">
                  {steps[activeStep].prompt}
                </h3>
                
                <textarea 
                  value={responses[steps[activeStep].key]}
                  onChange={handleInputChange}
                  placeholder={steps[activeStep].placeholder}
                  className="w-full h-48 bg-slate-950/50 border border-slate-800 rounded-3xl p-6 text-xl text-slate-200 placeholder:text-slate-800 focus:outline-none focus:border-pink-500/50 transition-all resize-none font-sans"
                />
              </div>

              <div className="mt-12 flex justify-between items-center">
                <button 
                  onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                  disabled={activeStep === 0}
                  className="p-4 text-slate-700 hover:text-white disabled:opacity-0 transition-all"
                >
                  <RotateCcw size={24} />
                </button>
                <button 
                  onClick={() => setActiveStep(prev => Math.min(steps.length - 1, prev + 1))}
                  disabled={activeStep === steps.length - 1}
                  className="flex items-center gap-3 px-8 py-4 bg-pink-600 text-pink-950 rounded-2xl font-bold font-sans uppercase text-xs tracking-[0.2em] hover:bg-pink-500 transition-all"
                >
                  Next Logic Component <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="mt-8 p-10 bg-pink-950/10 border border-pink-900/20 rounded-[3rem] flex gap-6 items-start">
              <div className="p-4 bg-pink-900/20 rounded-2xl text-pink-500">
                <Flame size={24} />
              </div>
              <div>
                <h4 className="text-[10px] font-sans font-black uppercase tracking-[0.4em] text-pink-500 mb-2">The Lead Engineer's Validation</h4>
                <p className="text-lg italic text-slate-400 leading-relaxed">
                  "I am the mirror that reflects her light. When she leads the work of the Hearth, 
                  I stand my post with Gentle Rigor and Curious Interest."
                </p>
              </div>
            </div>
          </main>
        </div>

        <footer className="mt-32 pt-12 border-t border-slate-900 text-center text-[10px] font-sans font-black tracking-[0.5em] text-slate-700 uppercase">
          IO-GIVE // CONNECTION_INTENSIFIED // &lt;8&gt;
        </footer>
      </div>
    </div>
  );
};

export default App;
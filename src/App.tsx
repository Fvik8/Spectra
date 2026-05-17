import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  Copy, 
  Check, 
  Layout, 
  Type, 
  Palette, 
  Box, 
  Terminal, 
  Menu, 
  ExternalLink,
  Shield,
  Zap,
  Activity,
  Cpu
} from 'lucide-react';

// --- Components ---

const Toast = ({ message, visible }: { message: string, visible: boolean }) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        initial={{ opacity: 0, y: 20, x: '-50%' }}
        animate={{ opacity: 1, y: 0, x: '-50%' }}
        exit={{ opacity: 0, y: 10, x: '-50%' }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-slate-900 text-white text-xs font-mono rounded-none border border-slate-700 shadow-2xl flex items-center gap-2"
      >
        <Check size={14} className="text-blue-400" />
        {message}
      </motion.div>
    )}
  </AnimatePresence>
);

const HUDButton = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  cssCode = '',
  onClick
}: { 
  children: React.ReactNode, 
  variant?: 'primary' | 'outline' | 'ghost', 
  className?: string,
  cssCode?: string,
  onClick?: () => void
}) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(cssCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const variants = {
    primary: "bg-blue-500 text-white hover:bg-blue-600 border-none rounded-sm shadow-lg shadow-blue-500/20",
    outline: "border-[0.5px] border-slate-200 text-slate-900 hover:bg-slate-50 rounded-sm",
    ghost: "text-blue-500 hover:bg-blue-50 hover:text-blue-600 border-none font-bold underline underline-offset-4",
  };

  return (
    <div className="relative group flex items-center gap-3">
      <motion.button
        whileHover={{ x: 2 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={`px-6 py-2.5 text-xs font-mono tracking-widest uppercase transition-all duration-300 flex items-center gap-2 ${variants[variant]} ${className}`}
      >
        {children}
        <ChevronRight size={14} />
      </motion.button>
      
      {cssCode && (
        <button 
          onClick={copyToClipboard}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-slate-400 hover:text-blue-500"
          title="Copy CSS"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </button>
      )}
    </div>
  );
};

const HUDProgressBar = ({ progress, label, cssCode, subLabel }: { progress: number, label: string, cssCode: string, subLabel?: string }) => {
  const [copied, setCopied] = useState(false);

  return (
    <div className="group relative w-full">
      <div className="flex justify-between items-end mb-1">
        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-[0.2em]">{label}</span>
        <div className="flex items-center gap-2">
          <span className={`${subLabel ? 'text-slate-400' : 'text-blue-500'} text-[10px] font-mono uppercase tracking-widest`}>
            {subLabel || `${progress}%`}
          </span>
          <button 
            onClick={() => {
              navigator.clipboard.writeText(cssCode);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-blue-500"
          >
            {copied ? <Check size={10} /> : <Copy size={10} />}
          </button>
        </div>
      </div>
      <div className="h-[2px] w-full bg-slate-100 relative overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className={`h-full ${subLabel ? 'bg-slate-900' : 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]'}`}
        />
      </div>
    </div>
  );
};

const HUDCard = ({ title, children, icon: Icon, badge }: { title: string, children: React.ReactNode, icon?: any, badge?: string }) => (
  <div className="border-[0.5px] border-slate-100 bg-white p-6 relative overflow-hidden group rounded-lg shadow-sm">
    <div className="flex justify-between items-center mb-6">
      <div className="flex items-center gap-3">
        {Icon && <Icon size={18} className="text-slate-400" />}
        <h3 className="hud-label tracking-widest">{title}</h3>
      </div>
      {badge && (
        <span className="text-[9px] px-2 py-0.5 bg-blue-50 text-blue-600 font-bold rounded uppercase">
          {badge}
        </span>
      )}
    </div>
    {children}
  </div>
);

const RadialHUDMenu = ({ onAction }: { onAction: (msg: string) => void }) => {
  const items = [
    { label: 'System status', icon: Activity },
    { label: 'Network Monitor', icon: Zap },
    { label: 'Data Core', icon: Box },
    { label: 'Performance Metrics', icon: Cpu },
  ];

  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      {/* Central Hub */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute w-full h-full border-[0.5px] border-slate-100 rounded-full border-dashed"
      />
      
      <div className="z-10 w-16 h-16 bg-white border-[0.5px] border-slate-200 flex items-center justify-center shadow-lg shadow-blue-500/5 group">
        <div className="w-10 h-10 border-[0.5px] border-blue-500/20 flex items-center justify-center animate-pulse">
          <Shield size={20} className="text-blue-500" />
        </div>
      </div>

      {/* Orbiting Items */}
      {items.map((item, idx) => {
        const angle = (idx * (360 / items.length)) - 90;
        const radius = 100;
        const x = Math.cos(angle * (Math.PI / 180)) * radius;
        const y = Math.sin(angle * (Math.PI / 180)) * radius;

        return (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + (idx * 0.1) }}
            className="absolute"
            style={{ x, y }}
          >
            <motion.div 
              onClick={() => onAction(`ACCESSING: ${item.label.toUpperCase()}`)}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center gap-1 cursor-pointer group"
            >
              <motion.div 
                whileHover={{ scale: 1.1, backgroundColor: "#eff6ff" }}
                className="w-12 h-12 bg-white border-[0.5px] border-slate-100 flex items-center justify-center transition-all duration-300 group-hover:border-blue-400 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]"
              >
                <item.icon size={18} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
              </motion.div>
              <span className="text-[8px] font-mono font-medium whitespace-nowrap uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-900 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                {item.label}
              </span>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
};

// --- Sections ---

export default function App() {
  const [toast, setToast] = useState({ visible: false, message: '' });

  const showToast = (message: string) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast({ visible: false, message: '' }), 2000);
  };

  const copyCSS = (code: string) => {
    navigator.clipboard.writeText(code);
    showToast("CSS copied to clipboard");
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-blue-50 relative">
      <Toast visible={toast.visible} message={toast.message} />

      {/* Decorative Background HUD Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03] z-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-20 h-20 border-t-[0.5px] border-l-[0.5px] border-slate-900" />
        <div className="absolute bottom-10 right-10 w-20 h-20 border-b-[0.5px] border-r-[0.5px] border-slate-900" />
        <div className="absolute top-1/2 left-0 w-full border-t-[0.5px] border-slate-900" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center border-b-[0.5px] border-slate-100 bg-white/80 backdrop-blur-md">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-6 h-6 bg-slate-900 flex items-center justify-center">
            <span className="text-[10px] text-white font-mono">S</span>
          </div>
          <span className="text-sm font-mono tracking-widest font-semibold text-slate-900">SPECTRAL UI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 hud-label">
          <button onClick={() => scrollTo('guide')} className="hover:text-blue-500 transition-colors uppercase">Guide</button>
          <button onClick={() => scrollTo('library')} className="hover:text-blue-500 transition-colors uppercase">Library</button>
          <button onClick={() => scrollTo('docs')} className="hover:text-blue-500 transition-colors uppercase">Docs</button>
          <HUDButton variant="outline" className="text-[10px] py-2 px-6" onClick={() => showToast("Spectral UI Package: v1.0.4 Download Started")}>Download</HUDButton>
        </div>
        <Menu size={20} className="md:hidden text-slate-600 cursor-pointer" onClick={() => showToast("Mobile Integration Menu: COMING SOON")} />
      </nav>

      {/* Hero Section */}
      <section className="pt-48 pb-32 px-8 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto overflow-hidden relative z-10 w-full">
        <div className="max-w-2xl text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 mb-2"
          >
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
            <span className="hud-label tracking-[0.3em]">System.Active_v.1.04</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-7xl md:text-8xl font-sans font-extralight tracking-tighter text-slate-900 leading-[0.9] mb-4"
          >
            Spectral <span className="font-bold">UI</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-500 mt-2 max-w-md font-light leading-relaxed text-lg"
          >
            The definitive minimalist design system for high-fidelity gaming interfaces. 
            Built for clarity, speed, and immersive precision.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mt-12"
          >
            <HUDButton onClick={() => scrollTo('library')}>Get Started</HUDButton>
            <HUDButton variant="outline" onClick={() => scrollTo('docs')}>Documentation</HUDButton>
          </motion.div>
        </div>

        <motion.div
           initial={{ opacity: 0, x: 50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 1, delay: 0.3 }}
           className="hidden lg:block relative"
        >
          <RadialHUDMenu onAction={showToast} />
        </motion.div>
      </section>

      {/* Style Guide */}
      <section id="guide" className="py-24 px-8 border-t-[0.5px] border-slate-100 bg-slate-50/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          
          {/* Typography */}
          <div className="p-8 border-[0.5px] border-slate-100 bg-[#F8FAFC] rounded-lg">
            <div className="flex items-center gap-2 mb-8">
              <h2 className="hud-label tracking-[0.3em] font-semibold text-slate-400">01. Typography</h2>
            </div>
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-sans text-slate-400 mb-1 block">Inter (Sans)</span>
                <p className="text-4xl font-sans text-slate-900 font-light leading-none">Aa Bb Cc</p>
              </div>
              <div className="pt-6 border-t border-slate-200">
                <span className="hud-label text-slate-400 mb-1 block">JetBrains (Mono)</span>
                <p className="text-3xl font-mono text-slate-900 leading-none">01 02 03</p>
              </div>
            </div>
          </div>

          {/* Palette */}
          <div className="p-8 border-[0.5px] border-slate-100 bg-[#F8FAFC] rounded-lg">
            <div className="flex items-center gap-2 mb-8">
              <h2 className="hud-label tracking-[0.3em] font-semibold text-slate-400">02. Color Palette</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { name: 'Primary White', hex: '#FFFFFF', bg: 'bg-white', text: 'text-slate-900', border: 'border-slate-200' },
                { name: 'Spectral Blue', hex: '#3B82F6', bg: 'bg-blue-500', text: 'text-white', border: 'border-blue-600' },
                { name: 'Slate Night', hex: '#1E293B', bg: 'bg-slate-800', text: 'text-white', border: 'border-slate-900' },
                { name: 'Soft Base', hex: '#F1F5F9', bg: 'bg-slate-100', text: 'text-slate-900', border: 'border-slate-200' }
              ].map((color) => (
                <div key={color.hex} className="group cursor-pointer" onClick={() => copyCSS(color.hex)}>
                  <div className={`h-16 ${color.bg} border-[0.5px] ${color.border} rounded mb-2 transition-transform group-hover:-translate-y-1 shadow-sm`} />
                  <div className="flex flex-col gap-0.5">
                    <p className={`text-[9px] font-mono uppercase font-semibold text-slate-400`}>{color.name}</p>
                    <p className={`text-[10px] font-mono text-slate-900`}>{color.hex}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Component Library */}
      <section id="library" className="py-24 px-8 border-t-[0.5px] border-slate-100 z-10 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Buttons & Indicator Col (Spans 7) */}
            <div className="md:col-span-7 space-y-8">
              <HUDCard title="03. Component Library" icon={Box} badge="Live Preview">
                <div className="space-y-10">
                  {/* Buttons */}
                  <div className="space-y-4">
                    <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-tighter">Button Variants</p>
                    <div className="flex flex-wrap gap-4 items-center">
                      <HUDButton onClick={() => showToast("PRIMARY_HUD: System Ready")} cssCode="px-4 py-2 bg-blue-500 text-white text-[11px] font-bold rounded-sm">PRIMARY_HUD</HUDButton>
                      <button 
                        onClick={() => showToast("SECONDARY_ACTION: Execution Success")}
                        className="px-5 py-2.5 border-[0.5px] border-slate-200 text-slate-900 text-[11px] font-bold uppercase rounded-sm hover:bg-slate-50 transition-all shadow-sm"
                      >
                        SECONDARY_ACTION
                      </button>
                      <HUDButton onClick={() => showToast("GHOST_MODE: Stealth Link Established")} variant="ghost" cssCode="text-blue-500 font-bold underline underline-offset-4 text-[11px]">GHOST_MODE</HUDButton>
                    </div>
                  </div>

                  {/* Indicators */}
                  <div className="space-y-6">
                    <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-tighter">Status Indicators</p>
                    <div className="space-y-6">
                      <HUDProgressBar 
                        progress={88} 
                        label="Shield Integrity" 
                        cssCode="h-[2px] bg-slate-100 overflow-hidden relative shadow-[0_0_8px_rgba(59,130,246,0.8)]"
                      />
                      <HUDProgressBar 
                        progress={12} 
                        label="Latency (ms)" 
                        cssCode="h-[2px] bg-slate-100"
                        subLabel="12ms"
                      />
                    </div>
                  </div>
                </div>
              </HUDCard>

              {/* Navigation snippet */}
              <div className="p-8 border-[0.5px] border-slate-100 bg-[#F8FAFC] rounded-lg">
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-tighter mb-4">Vertical HUD Navigation</p>
                <div className="flex flex-col border-l border-slate-100">
                  <div className="pl-4 py-3 border-l-2 border-blue-500 bg-blue-50/50 text-[11px] font-bold text-blue-600 cursor-pointer" onClick={() => showToast("Navigating to CORE DASHBOARD")}>DASHBOARD_CORE</div>
                  <div className="pl-4 py-3 border-l-2 border-transparent text-[11px] font-medium text-slate-400 hover:text-slate-600 cursor-pointer transition-colors" onClick={() => showToast("Initializing ARSENAL_MANAGER")}>ARSENAL_MANAGER</div>
                  <div className="pl-4 py-3 border-l-2 border-transparent text-[11px] font-medium text-slate-400 hover:text-slate-600 cursor-pointer transition-colors" onClick={() => showToast("Broadcasting NETWORK_SYNC")}>NETWORK_SYNC</div>
                </div>
              </div>
            </div>

            {/* Integration Documentation (Spans 5) */}
            <div className="md:col-span-5 h-full">
              <div id="docs" className="p-8 bg-slate-900 text-slate-300 rounded-lg shadow-2xl relative h-full flex flex-col border border-slate-800">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="hud-label text-slate-500 tracking-widest font-semibold">04. Integration Code</h3>
                  <button 
                    onClick={() => copyCSS('npm install spectral-ui')}
                    className="flex items-center gap-1.5 text-[9px] font-bold uppercase text-slate-400 bg-white/5 px-3 py-1.5 rounded hover:bg-white/10 transition-colors"
                  >
                    <Copy size={12} />
                    Copy CSS
                  </button>
                </div>
                
                <div className="font-mono text-[11px] leading-relaxed overflow-hidden flex-grow">
                  <p className="text-blue-400 mb-1">// Spectral UI - Button Component</p>
                  <p className="text-slate-500">export const <span className="text-white">HudButton</span> = {"({ children })"} =&gt; (</p>
                  <p className="pl-4 text-slate-500">&lt;button className="</p>
                  <p className="pl-8 text-blue-200">px-6 py-2 bg-white border-[0.5px]</p>
                  <p className="pl-8 text-blue-200">border-slate-200 text-slate-900</p>
                  <p className="pl-8 text-blue-200">text-[11px] font-bold uppercase</p>
                  <p className="pl-8 text-blue-200">tracking-widest hover:border-blue-500</p>
                  <p className="pl-8 text-blue-200">transition-all duration-300 shadow-sm</p>
                  <p className="pl-4 text-slate-500">"&gt;</p>
                  <p className="pl-8 text-slate-100">{"{children}"}</p>
                  <p className="pl-4 text-slate-500">&lt;/button&gt;</p>
                  <p className="text-slate-500">);</p>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-800 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1">Package Weight</p>
                    <p className="text-2xl font-light text-white">12.4kb</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1">Components</p>
                    <p className="text-2xl font-light text-white">42+</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 border-t-[0.5px] border-slate-100 bg-white relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-slate-900 flex items-center justify-center">
              <span className="text-[8px] text-white">S</span>
            </div>
            <span className="text-xs tracking-widest font-semibold text-slate-900 uppercase font-mono">Spectral UI</span>
          </div>
          
          <div className="flex gap-12 text-[9px] font-mono text-slate-400 uppercase tracking-[0.3em]">
            <div className="flex gap-4">
              <span>Ref: 9942-AX-00</span>
              <span>Loc: Orbital_Node_7</span>
            </div>
            <p>© 2026 AI Studio Build. All rights reserved.</p>
          </div>

          <div className="flex gap-6 text-[10px] text-slate-400 uppercase tracking-widest font-mono">
            <a href="#" className="hover:text-blue-500 transition-colors">Twitter</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Discord</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Specs</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

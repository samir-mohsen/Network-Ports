import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileDown, Search, ShieldAlert, Zap, ServerCrash, Key, ShieldCheck, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

import { portsData, PortData } from '../data/ports';
import { getIconByName } from '../components/IconResolver';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPort, setSelectedPort] = useState<PortData>(portsData[0]);
  const [isExporting, setIsExporting] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('0xsamraa-auth');
    navigate('/login');
  };

  const exportPDF = async () => {
    if (!printRef.current) return;
    setIsExporting(true);
    
    try {
      const canvas = await html2canvas(printRef.current, {
        scale: 2,
        backgroundColor: '#050505', // ensure dark background in pdf
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`0xsamraa-port-${selectedPort.port}-report.pdf`);
    } catch (err) {
      console.error('Failed to export PDF', err);
    } finally {
      setIsExporting(false);
    }
  };

  const filteredPorts = portsData.filter((p) => 
    p.port.toString().includes(searchQuery) || 
    p.service.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen bg-cyber-bg flex flex-col font-sans overflow-hidden text-stone-200">
      
      {/* Top Navigation */}
      <nav className="h-16 border-b border-cyber-border bg-cyber-surface flex items-center justify-between px-6 shrink-0 z-10 relative shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-cyber-bg border border-neon-green/50 flex items-center justify-center">
            <Zap className="w-4 h-4 text-neon-green" />
          </div>
          <span className="font-mono font-bold text-xl tracking-tight text-white glitch-effect" data-text="0xsamraa">
            0xsamraa
          </span>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 font-mono text-xs text-stone-400">
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse"></span>
            SYS.ONLINE
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-stone-400 hover:text-white hover:bg-cyber-border/50 px-3 py-1.5 rounded transition-colors text-sm font-mono"
            title="Disconnect"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">DISCONNECT</span>
          </button>
        </div>
      </nav>

      {/* Main Layout */}
      <main className="flex-1 flex overflow-hidden">
        
        {/* Sidebar */}
        <aside className="w-full md:w-80 border-r border-cyber-border bg-cyber-surface-dark flex flex-col z-10 shadow-xl shrink-0 transition-all">
          <div className="p-4 border-b border-cyber-border">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
              <input
                type="text"
                placeholder="Search ports or services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-cyber-bg border border-cyber-border rounded px-9 py-2.5 text-white placeholder:text-stone-600 font-mono text-sm focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/30 transition-all"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 scrollbar-hide">
            <div className="space-y-1">
              {filteredPorts.length === 0 ? (
                <div className="p-4 text-center font-mono text-xs text-stone-500">NO TARGETS FOUND</div>
              ) : (
                filteredPorts.map((portInfo) => (
                  <button
                    key={portInfo.port}
                    onClick={() => setSelectedPort(portInfo)}
                    className={cn(
                      "w-full text-left px-4 py-3 rounded border flex items-center justify-between transition-all font-mono group",
                      selectedPort.port === portInfo.port
                        ? "bg-neon-green/10 border-neon-green text-neon-green"
                        : "bg-transparent border-transparent hover:bg-cyber-surface text-stone-400 hover:text-stone-200"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className={cn(
                        "w-2 h-2 rounded-full",
                        selectedPort.port === portInfo.port ? "bg-neon-green shadow-[0_0_8px_#00FF41]" : "bg-stone-600"
                      )} />
                      <span className="font-semibold">{portInfo.port}</span>
                    </div>
                    <span className="text-xs uppercase opacity-80">{portInfo.service}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-cyber-bg relative p-4 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedPort.port}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto"
            >
              <div 
                ref={printRef}
                className="bg-cyber-surface border border-cyber-border rounded-xl shadow-2xl p-6 md:p-8 relative overflow-hidden"
              >
                {/* Decorative background grid */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(var(--color-cyber-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-cyber-border) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 relative z-10 mb-10 border-b border-cyber-border/50 pb-8">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-xl bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center shrink-0">
                      {getIconByName(selectedPort.iconName, "text-neon-cyan", 28)}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h2 className="text-4xl font-mono border-b-2 border-neon-cyan text-white pb-1 font-bold">
                          {selectedPort.port}
                        </h2>
                        <span className="bg-cyber-border px-2 py-0.5 rounded text-xs font-mono font-medium text-stone-300">
                          {selectedPort.protocol}
                        </span>
                      </div>
                      <p className="text-lg text-neon-cyan font-mono uppercase tracking-widest mt-2 font-semibold">
                        {selectedPort.service}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={exportPDF}
                    disabled={isExporting}
                    data-html2canvas-ignore
                    className="shrink-0 flex items-center gap-2 bg-cyber-bg border border-cyber-border text-stone-300 hover:text-white hover:border-neon-cyan hover:bg-neon-cyan/5 px-4 py-2.5 rounded font-mono text-xs font-semibold tracking-wider transition-all"
                  >
                    <FileDown className="w-4 h-4" />
                    {isExporting ? 'GENERATING...' : 'EXPORT REPORT'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 w-full font-sans">
                  {/* Usage Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 font-mono text-stone-400 border-b border-cyber-border/50 pb-2">
                      <ServerCrash className="w-4 h-4" />
                      <h3 className="text-sm font-semibold tracking-widest uppercase">Service Usage</h3>
                    </div>
                    <p className="text-stone-300 leading-relaxed text-sm md:text-base selection:bg-neon-cyan/30">
                      {selectedPort.usage}
                    </p>
                  </div>

                  {/* Security Notes Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 font-mono text-neon-green border-b border-neon-green/20 pb-2">
                      <ShieldAlert className="w-4 h-4" />
                      <h3 className="text-sm font-semibold tracking-widest uppercase">Security Intelligence</h3>
                    </div>
                    <div className="bg-neon-green/5 border border-neon-green/20 rounded-lg p-4 text-stone-300 leading-relaxed text-sm md:text-base selection:bg-neon-green/30">
                      {selectedPort.securityNotes}
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Global strict styles to hide scrollbars where not needed but allow scrolling */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

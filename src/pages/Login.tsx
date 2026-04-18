import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal, Shield, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    
    // Simulate network delay and validation
    setTimeout(() => {
      if (email && password.length >= 6) {
        // Simple mock auth success
        localStorage.setItem('0xsamraa-auth', 'true');
        navigate('/dashboard');
      } else {
        setError('Invalid credentials. Access denied.');
        setIsAuthenticating(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-cyber-bg flex items-center justify-center p-4">
      
      {/* Background terminal aesthetic elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-5">
        <div className="font-mono text-xs whitespace-pre text-neon-green/30 p-4">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i}>[root@0xsamraa ~]# tcpdump -i eth0 port 443 -v -n</div>
          ))}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-cyber-surface border border-cyber-border rounded-lg shadow-2xl overflow-hidden relative">
          
          {/* Top terminal bar */}
          <div className="bg-cyber-border/50 px-4 py-2 border-b border-cyber-border flex items-center justify-between">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="font-mono text-xs text-stone-400">auth_module.sh</div>
            <div className="w-4 h-4"></div>
          </div>

          <div className="p-8">
            <div className="flex flex-col items-center justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-cyber-border/40 border border-cyber-border flex items-center justify-center mb-4 relative">
                <Shield className="w-8 h-8 text-neon-green" />
                <div className="absolute inset-0 rounded-full border border-neon-green/50 animate-ping"></div>
              </div>
              <h1 className="text-2xl font-bold font-mono tracking-tight text-white glitch-effect" data-text="0xsamraa">
                0xsamraa
              </h1>
              <p className="text-sm font-mono text-stone-500 mt-2 uppercase tracking-widest">
                Restricted Access
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded text-sm font-mono flex items-start gap-2"
                >
                  <Lock className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}
              
              <div className="space-y-2">
                <label className="text-xs font-mono font-medium text-stone-400 uppercase tracking-wider block">
                  Operator Identity
                </label>
                <div className="relative">
                  <Terminal className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="agent@0xsamraa.com"
                    className="w-full bg-cyber-bg border border-cyber-border rounded px-10 py-3 text-white placeholder:text-stone-600 font-mono text-sm focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green/50 transition-all"
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-mono font-medium text-stone-400 uppercase tracking-wider block">
                  Passphrase
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-cyber-bg border border-cyber-border rounded px-10 py-3 text-white placeholder:text-stone-600 font-mono text-sm focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green/50 transition-all"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isAuthenticating}
                className={cn(
                  "w-full py-3 px-4 rounded font-mono text-sm font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2",
                  isAuthenticating 
                    ? "bg-cyber-bg border border-cyber-border text-stone-500 cursor-not-allowed" 
                    : "bg-neon-green hover:bg-neon-green/90 text-black shadow-[0_0_15px_rgba(0,255,65,0.3)] hover:shadow-[0_0_25px_rgba(0,255,65,0.5)]"
                )}
              >
                {isAuthenticating ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-stone-500 border-t-transparent animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  'Initialize Connection'
                )}
              </button>
            </form>
          </div>
          
        </div>
      </motion.div>
    </div>
  );
}

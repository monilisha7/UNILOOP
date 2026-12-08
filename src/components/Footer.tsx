import React from 'react';
import { RotateCw, ShieldCheck, Heart, Sparkles } from 'lucide-react';

interface FooterProps {
  onSelectCategory?: (category: string) => void;
  setActiveTab?: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, setActiveTab }) => {
  return (
    <footer className="bg-[#070D20] border-t border-white/10 pt-16 pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white font-bold text-lg">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-lime-400">
                <RotateCw className="w-3.5 h-3.5" />
              </div>
              <span>UNI<span className="text-cyan-400">LOOP</span></span>
            </div>
            <p className="text-cyan-300 font-semibold text-sm">
              Your campus. Your people. Your loop.
            </p>
            <p className="text-slate-400 leading-relaxed text-xs max-w-sm">
              Don’t let good textbooks, scientific calculators, and dorm gear retire early. UNILOOP keeps campus essentials circulating between student batches.
            </p>
</div>

          {/* Categories */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-lime-400 mb-4 text-[11px]">
              Campus Categories
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => {
                    onSelectCategory?.('Stationery & Academic');
                    setActiveTab?.('marketplace');
                  }}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 text-left"
                >
                  <span>📐 Stationery & Academic</span>
                  <span className="text-[10px] text-cyan-400 bg-cyan-400/10 px-1 py-0.2 rounded font-semibold">Calculators</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory?.('Books');
                    setActiveTab?.('marketplace');
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  📚 Prescribed Textbooks & Notes
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory?.('Electronics');
                    setActiveTab?.('marketplace');
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  🎧 Headphones & Desk Gear
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory?.('Hostel Essentials');
                    setActiveTab?.('marketplace');
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  🫖 Kettles, Lamps & Organizers
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory?.('Uniform');
                    setActiveTab?.('marketplace');
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  🥼 Lab Aprons & Department Wear
                </button>
              </li>
            </ul>
          </div>

          {/* Platform Features */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-lime-400 mb-4 text-[11px]">
              Circulation Features
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => setActiveTab?.('marketplace')} className="hover:text-white transition-colors cursor-pointer">
                  Campus Marketplace Discovery
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab?.('sell')} className="hover:text-white transition-colors cursor-pointer">
                  AI Price Check Simulator
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab?.('wanted')} className="hover:text-white transition-colors cursor-pointer">
                  Wanted Demand Board
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab?.('exchange')} className="hover:text-white transition-colors cursor-pointer">
                  Loop Product-for-Product Exchange
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab?.('chat')} className="hover:text-white transition-colors cursor-pointer">
                  Safe Campus LoopChat
                </button>
              </li>
            </ul>
          </div>

          {/* Safety & Ethics */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-lime-400 mb-4 text-[11px] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>Campus Safety Rules</span>
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>• Always arrange handovers in public spots (Library foyer, SAC, Cafeteria steps).</li>
              <li>• Inspect gadgets and book pages in-person prior to any cash or UPI transfer.</li>
              <li>• Verify seller batch year & college email.</li>
              <li>• Zero platform commission on student peer transactions.</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <p>© 2026 UNILOOP. Built for BCA Artificial Intelligence & Machine Learning Project Presentation.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              Made with <Heart className="w-3 h-3 text-rose-400 fill-current" /> for sustainable campuses
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

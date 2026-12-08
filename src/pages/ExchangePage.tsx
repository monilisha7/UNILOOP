import React, { useState } from 'react';
import { Repeat, ArrowRightLeft, Sparkles, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { ExchangeListing, ProductCategory, ProductCondition } from '../types';

interface ExchangePageProps {
  exchanges: ExchangeListing[];
  onProposeSwap: (exchangeId: string, offerDetails: string) => void;
  onCreateExchange: (exchange: Omit<ExchangeListing, 'id' | 'postedBy' | 'status' | 'postedDate'>) => void;
}

export const ExchangePage: React.FC<ExchangePageProps> = ({
  exchanges,
  onProposeSwap,
  onCreateExchange
}) => {
  const [selectedExchange, setSelectedExchange] = useState<ExchangeListing | null>(null);
  const [offerItemTitle, setOfferItemTitle] = useState('');
  const [offerItemCondition, setOfferItemCondition] = useState('Good');
  const [offerMessage, setOfferMessage] = useState('');
  const [showModal, setShowModal] = useState(false);

  const handleOpenModal = (exchange: ExchangeListing) => {
    setSelectedExchange(exchange);
    setShowModal(true);
  };

  const handleSubmitProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerItemTitle.trim() || !selectedExchange) return;

    onProposeSwap(
      selectedExchange.id,
      `Offered: ${offerItemTitle.trim()} (${offerItemCondition}) - Message: ${offerMessage.trim()}`
    );

    setShowModal(false);
    setOfferItemTitle('');
    setOfferMessage('');
  };
  

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 pb-24">
      
      {/* Exchange Hero */}
      <div className="bg-[#0F1E42]/60 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-xl text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-300 text-xs font-bold border border-cyan-400/20">
          <Repeat className="w-3.5 h-3.5 text-lime-400" />
          <span>ZERO MONEY NEEDED · PRODUCT-FOR-PRODUCT</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Loop Exchange: Direct Campus Swaps
        </h1>

        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          Completed your semester math requirement and now need an engineering drafter? Propose a direct barter swap with fellow students on campus.
        </p>

        <div className="pt-2 flex items-center justify-center gap-4 text-xs text-lime-400 font-mono">
          <span>✔ Zero Cash Needed</span>
          <span>·</span>
          <span>✔ Fair Value Parity</span>
          <span>·</span>
          <span>✔ Library Handover</span>
        </div>
      </div>
      <div className="flex justify-end">
  <button
    onClick={() => setShowModal(true)}
    className="px-5 py-3 rounded-xl bg-lime-400 text-slate-950 font-bold text-sm"
  >
    + Create Exchange Listing
  </button>
</div>

      {/* Exchanges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exchanges.map((item) => (
          <div
            key={item.id}
            className="bg-[#0F1E42]/60 border border-white/10 rounded-3xl overflow-hidden p-5 space-y-4 shadow-xl flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="relative aspect-16/9 rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
                <img src={item.offeredItem.image} alt={item.offeredItem.title} className="w-full h-full object-cover" />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#0B1633]/90 text-lime-400 font-bold text-[10px]">
                  Offering: {item.offeredItem.condition}
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Has to Offer:</span>
                  <h3 className="text-sm font-bold text-white">{item.offeredItem.title}</h3>
                </div>

                <div className="p-3 rounded-xl bg-blue-900/20 border border-blue-500/30 text-xs">
                  <span className="text-[10px] text-cyan-300 uppercase font-bold block">Looking to swap for:</span>
                  <p className="font-semibold text-white mt-0.5">{item.seekingItem.title}</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleOpenModal(item)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <ArrowRightLeft className="w-3.5 h-3.5 text-lime-400" />
              <span>Propose Swap Offer</span>
            </button>
          </div>
        ))}
      </div>

      {/* Swap Modal */}
      {showModal && selectedExchange && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="bg-[#0F1E42] border border-white/20 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-sm font-bold text-white">Propose Item Swap</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white font-bold">✕</button>
            </div>

            <form onSubmit={handleSubmitProposal} className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs">
                <span className="text-slate-400 block">You will receive:</span>
                <span className="font-bold text-white">{selectedExchange.offeredItem.title}</span>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-300">What item will you give in return? *</label>
                <input
                  type="text"
                  value={offerItemTitle}
                  onChange={(e) => setOfferItemTitle(e.target.value)}
                  placeholder="e.g. My Casio fx-82MS or Physics Laboratory Journal"
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-300">Condition of your item</label>
                <select
                  value={offerItemCondition}
                  onChange={(e) => setOfferItemCondition(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#070D20] border border-white/15 text-white"
                >
                  <option value="Like New">Like New</option>
                  <option value="Good">Good</option>
                  <option value="Fair">Fair</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-300">Message to Student</label>
                <textarea
                  value={offerMessage}
                  onChange={(e) => setOfferMessage(e.target.value)}
                  rows={2}
                  placeholder="Suggest a meetup at the library or hostel..."
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-lime-400 text-slate-950 font-bold"
                >
                  Send Proposal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

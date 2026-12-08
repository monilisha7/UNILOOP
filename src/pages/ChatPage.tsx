import React, { useState, useRef, useEffect } from 'react';
import { Send, ShieldCheck, MapPin, ExternalLink, Sparkles, User } from 'lucide-react';
import { ChatConversation, ChatMessage } from '../types';

interface ChatPageProps {
  conversations: ChatConversation[];
  activeConversationId: string;
  onSelectConversation: (id: string) => void;
  onSendMessage: (conversationId: string, text: string) => void;
  onViewProduct: (productId: string) => void;
}

export const ChatPage: React.FC<ChatPageProps> = ({
  conversations,
  activeConversationId,
  onSelectConversation,
  onSendMessage,
  onViewProduct,
}) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeChat =
    conversations.find((c) => c.id === activeConversationId) || conversations[0];

  const quickReplies = [
    'Hi, is this still available?',
    'Can you meet at the Central Library foyer?',
    'Is the price negotiable?',
    'Can I inspect it tomorrow at 2 PM?'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeChat?.messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(activeChat.id, inputText.trim());
    setInputText('');
  };

  const handleQuickReply = (text: string) => {
    onSendMessage(activeChat.id, text);
  };

  if (!activeChat) {
    return <div className="p-8 text-center text-slate-400">No active conversations.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 h-[calc(100vh-140px)] min-h-[620px]">
      <div className="bg-[#0F1E42]/80 border border-white/10 rounded-3xl h-full flex flex-col md:flex-row overflow-hidden shadow-2xl backdrop-blur-xl">
        
        {/* Left Sidebar: Conversations List */}
        <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-white/10 bg-[#070D20]/80 flex flex-col shrink-0">
          
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <h2 className="text-base font-bold text-white tracking-tight">LoopChat</h2>
            <span className="px-2 py-0.5 rounded-full bg-cyan-400/10 text-cyan-300 text-[10px] font-semibold flex items-center gap-1 border border-cyan-400/20">
              <ShieldCheck className="w-3 h-3" /> Campus Safe
            </span>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-white/5">
            {conversations.map((conv) => {
              const isActive = conv.id === activeChat.id;
              return (
                <button
                  key={conv.id}
                  onClick={() => onSelectConversation(conv.id)}
                  className={`w-full p-3.5 text-left transition-colors flex items-start gap-3 cursor-pointer ${
                    isActive ? 'bg-blue-600/20 border-l-4 border-lime-400' : 'hover:bg-white/5'
                  }`}
                >
                  <img
                    src={conv.sellerAvatar}
                    alt={conv.sellerName}
                    className="w-10 h-10 rounded-full object-cover shrink-0 ring-1 ring-white/15"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white truncate">{conv.sellerName}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{conv.lastTimestamp}</span>
                    </div>
                    <div className="text-[11px] text-cyan-300 truncate mt-0.5">
                      {conv.productTitle}
                    </div>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">
                      {conv.lastMessage}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Main Chat Thread */}
        <div className="flex-1 flex flex-col bg-[#0B1633]/50">
          
          {/* Active Product Bar Header */}
          <div className="p-3.5 border-b border-white/10 bg-[#070D20]/60 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={activeChat.productImage}
                alt={activeChat.productTitle}
                className="w-10 h-10 rounded-xl object-cover border border-white/10 shrink-0"
              />
              <div className="min-w-0">
                <h3 className="text-xs font-bold text-white truncate">
                  {activeChat.productTitle}
                </h3>
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span className="font-mono font-black text-lime-400">₹{activeChat.productPrice}</span>
                  <span>•</span>
                  <span>Chatting with {activeChat.sellerName}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onViewProduct(activeChat.productId)}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 transition-colors shrink-0 cursor-pointer flex items-center gap-1"
            >
              <span>View Item</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Messages History */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {(activeChat.messages || []).map((msg) => {
              const isMe = msg.senderId === 'me';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-xs shadow-md leading-relaxed ${
                      isMe
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-xs'
                        : 'bg-[#0F1E42] border border-white/10 text-slate-200 rounded-bl-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1 px-1 font-mono">
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Reply Pills */}
          <div className="px-4 py-2 border-t border-white/5 bg-[#070D20]/40 flex gap-2 overflow-x-auto no-scrollbar">
            {quickReplies.map((qr) => (
              <button
                key={qr}
                onClick={() => handleQuickReply(qr)}
                className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0"
              >
                {qr}
              </button>
            ))}
          </div>

          {/* Message Input Box */}
          <form onSubmit={handleSend} className="p-3 border-t border-white/10 bg-[#070D20]/80 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`Message ${activeChat.sellerName.split(' ')[0]}...`}
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 text-white font-bold text-xs shadow-md transition-colors cursor-pointer flex items-center gap-1.5 shrink-0"
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};

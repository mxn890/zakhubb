
import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Send, 
  MoreVertical, 
  Archive, 
  Trophy, 
  User, 
  Building2, 
  Target, 
  Plus, 
  X, 
  Loader2, 
  Star, 
  Trash2, 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight, 
  RefreshCw, 
  MoreHorizontal, 
  Reply, 
  Forward, 
  Paperclip, 
  Smile, 
  Image as ImageIcon, 
  Clock, 
  AlertCircle, 
  Menu, 
  Inbox as InboxIcon, 
  Send as SendIcon, 
  File, 
  Tag,
  Mail,
  CheckCircle,
  Filter,
  RotateCcw
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Conversation } from '../types';

const Inbox: React.FC = () => {
  const { 
    conversations, 
    leads,
    sendMessage, 
    sendDirectEmail,
    markConversationRead, 
    markDealWon, 
    stopFollowUps, 
    reAddToCampaign 
  } = useAppContext();

  // Selection & Filtering State
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');
  const [activeFolder, setActiveFolder] = useState<'inbox' | 'sent' | 'starred' | 'drafts'>('inbox');
  const [replyText, setReplyText] = useState('');
  const [starredIds, setStarredIds] = useState<string[]>([]);
  
  // Compose Modal State
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [composeRecipient, setComposeRecipient] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');
  const [isSending, setIsSending] = useState(false);

  // Expanded Right Panel State
  const [showRightPanel, setShowRightPanel] = useState(true);

  // Refs for scrolling
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Derived State
  const selectedConversation = conversations.find(c => c.id === selectedId);
  
  const filteredConversations = conversations.filter(c => {
      // 1. Folder Logic
      if (activeFolder === 'sent') {
          const hasUserMsg = c.messages.some(m => m.sender === 'user');
          if (!hasUserMsg) return false;
      } else if (activeFolder === 'starred') {
          if (!starredIds.includes(c.id)) return false;
      } else if (activeFolder === 'drafts') {
          // No drafts logic in mock yet
          return false;
      } else {
          // Inbox: Default view
      }

      // 2. Search Logic
      const matchesSearch = c.leadName.toLowerCase().includes(searchText.toLowerCase()) || 
                            c.subject.toLowerCase().includes(searchText.toLowerCase());
      
      return matchesSearch;
  });

  // Effects
  useEffect(() => {
      // Mark as read when selected
      if (selectedId) {
          const conv = conversations.find(c => c.id === selectedId);
          if (conv && !conv.isRead) {
              markConversationRead(selectedId);
          }
          // Scroll to bottom
          setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
      }
  }, [selectedId, conversations]);

  const handleSendReply = async () => {
      if (!selectedId || !replyText.trim()) return;
      await sendMessage(selectedId, replyText);
      setReplyText('');
  };

  const handleSendNewMessage = async () => {
      if (!composeRecipient || !composeSubject || !composeBody) return;
      setIsSending(true);
      await sendDirectEmail(composeRecipient, composeSubject, composeBody);
      setIsSending(false);
      setIsComposeOpen(false);
      // Reset form
      setComposeRecipient('');
      setComposeSubject('');
      setComposeBody('');
  };

  const handleAction = async (action: 'won' | 'stop' | 'readd') => {
      if (!selectedConversation) return;
      
      switch(action) {
          case 'won':
              await markDealWon(selectedConversation.leadId);
              break;
          case 'stop':
              await stopFollowUps(selectedConversation.leadId);
              break;
          case 'readd':
              await reAddToCampaign(selectedConversation.leadId);
              break;
      }
  };

  const toggleStar = (e: React.MouseEvent, id: string) => {
      e.stopPropagation();
      setStarredIds(prev => prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]);
  };

  // Helper for message timestamp
  const formatTime = (iso: string) => {
      const date = new Date(iso);
      const now = new Date();
      if (date.toDateString() === now.toDateString()) {
          return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  const SidebarItem = ({ id, icon: Icon, label, count }: { id: typeof activeFolder, icon: any, label: string, count?: number }) => (
      <button 
        onClick={() => setActiveFolder(id)}
        className={`w-full flex items-center justify-between px-6 py-2 rounded-r-full text-sm font-medium transition-colors mb-0.5 ${
            activeFolder === id 
            ? 'bg-red-50 text-red-600 font-bold' 
            : 'text-slate-600 hover:bg-slate-100'
        }`}
      >
          <div className="flex items-center gap-4">
              <Icon size={18} />
              <span>{label}</span>
          </div>
          {count !== undefined && count > 0 && (
              <span className={`text-xs ${activeFolder === id ? 'font-bold' : ''}`}>{count}</span>
          )}
      </button>
  );

  return (
    <>
    <div className="flex h-full bg-white overflow-hidden">
      
      {/* 1. GMAIL-STYLE SIDEBAR (Left Rail) */}
      <div className="w-60 flex-shrink-0 flex flex-col py-4 border-r border-slate-100 bg-white">
          <div className="px-4 mb-6">
              <button 
                onClick={() => setIsComposeOpen(true)}
                className="flex items-center gap-3 px-6 py-4 bg-white hover:shadow-lg shadow-md rounded-2xl transition-all border border-slate-100 text-slate-700 hover:bg-slate-50 group"
              >
                  <Plus size={24} className="text-red-500 group-hover:rotate-90 transition-transform duration-300" />
                  <span className="font-medium text-sm">Compose</span>
              </button>
          </div>

          <nav className="flex-1 overflow-y-auto pr-2">
              <SidebarItem id="inbox" icon={InboxIcon} label="Inbox" count={conversations.filter(c => !c.isRead).length} />
              <SidebarItem id="starred" icon={Star} label="Starred" count={starredIds.length} />
              <SidebarItem id="sent" icon={SendIcon} label="Sent" />
              <SidebarItem id="drafts" icon={File} label="Drafts" />
              
              <div className="mt-4 pt-4 border-t border-slate-100 px-6">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Labels</h3>
                  <div className="space-y-3">
                      <div className="flex items-center gap-4 text-slate-600 text-sm cursor-pointer hover:text-slate-900">
                          <Tag size={16} className="text-emerald-500" /> Deals Won
                      </div>
                      <div className="flex items-center gap-4 text-slate-600 text-sm cursor-pointer hover:text-slate-900">
                          <Tag size={16} className="text-amber-500" /> Follow Up
                      </div>
                      <div className="flex items-center gap-4 text-slate-600 text-sm cursor-pointer hover:text-slate-900">
                          <Tag size={16} className="text-blue-500" /> High Value
                      </div>
                  </div>
              </div>
          </nav>
      </div>

      {/* 2. MAIN LIST / CONVERSATION AREA */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
          
          {/* Top Toolbar */}
          <div className="h-14 border-b border-slate-200 flex items-center justify-between px-4 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
              <div className="flex items-center gap-2 flex-1 max-w-2xl">
                  {selectedId ? (
                      <div className="flex items-center gap-2">
                          <button onClick={() => setSelectedId(null)} className="p-2 hover:bg-slate-100 rounded-full text-slate-600 mr-2">
                              <ArrowLeft size={18} />
                          </button>
                          <button className="p-2 hover:bg-slate-100 rounded-full text-slate-600" title="Archive">
                              <Archive size={18} />
                          </button>
                          <button className="p-2 hover:bg-slate-100 rounded-full text-slate-600" title="Report Spam">
                              <AlertCircle size={18} />
                          </button>
                          <button className="p-2 hover:bg-slate-100 rounded-full text-slate-600" title="Delete">
                              <Trash2 size={18} />
                          </button>
                          <div className="h-5 w-px bg-slate-200 mx-1"></div>
                          <button className="p-2 hover:bg-slate-100 rounded-full text-slate-600" title="Mark as Unread">
                              <Mail size={18} />
                          </button>
                          <button className="p-2 hover:bg-slate-100 rounded-full text-slate-600" title="Add to Tasks">
                              <CheckCircle size={18} />
                          </button>
                      </div>
                  ) : (
                      <div className="relative w-full max-w-xl">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Search size={18} className="text-slate-400" />
                          </div>
                          <input 
                              type="text" 
                              className="block w-full pl-10 pr-3 py-2.5 border-none rounded-lg bg-slate-100 text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-0 focus:bg-white transition-colors sm:text-sm shadow-inner" 
                              placeholder="Search mail"
                              value={searchText}
                              onChange={(e) => setSearchText(e.target.value)}
                          />
                          <div className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer">
                              <Filter size={18} className="text-slate-400 hover:text-slate-600" />
                          </div>
                      </div>
                  )}
              </div>

              <div className="flex items-center gap-3 text-slate-500 text-sm">
                  <span>1-50 of 133</span>
                  <button className="p-1.5 hover:bg-slate-100 rounded-full"><ChevronLeft size={18} /></button>
                  <button className="p-1.5 hover:bg-slate-100 rounded-full"><ChevronRight size={18} /></button>
              </div>
          </div>

          <div className="flex-1 flex overflow-hidden">
              
              {/* MESSAGE LIST */}
              {(!selectedId) && (
                  <div className="flex-1 overflow-y-auto custom-scrollbar">
                      {filteredConversations.length === 0 ? (
                          <div className="flex flex-col items-center justify-center h-full text-slate-400">
                              <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                                  <InboxIcon size={64} className="opacity-20" />
                              </div>
                              <p className="font-medium">Your inbox is empty</p>
                          </div>
                      ) : (
                          <div className="divide-y divide-slate-100">
                              {filteredConversations.map(conv => {
                                  const isStarred = starredIds.includes(conv.id);
                                  return (
                                      <div 
                                        key={conv.id}
                                        onClick={() => setSelectedId(conv.id)}
                                        className={`flex items-center px-4 py-2.5 hover:shadow-md cursor-pointer group transition-all duration-200 border-l-4 ${
                                            !conv.isRead ? 'bg-white border-l-blue-500' : 'bg-slate-50/30 border-l-transparent'
                                        }`}
                                      >
                                          <div className="flex items-center gap-3 min-w-[200px] w-[20%] pr-4">
                                              <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer" onClick={(e) => e.stopPropagation()} />
                                              <button onClick={(e) => toggleStar(e, conv.id)} className="text-slate-300 hover:text-amber-400 focus:outline-none">
                                                  <Star size={18} fill={isStarred ? "#fbbf24" : "none"} className={isStarred ? "text-amber-400" : ""} />
                                              </button>
                                              <span className={`truncate text-sm ${!conv.isRead ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>
                                                  {conv.leadName}
                                              </span>
                                          </div>

                                          <div className="flex-1 flex items-center min-w-0 pr-4">
                                              <span className={`truncate text-sm ${!conv.isRead ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>
                                                  {conv.subject}
                                              </span>
                                              <span className="mx-2 text-slate-400 text-sm">-</span>
                                              <span className="truncate text-sm text-slate-500">
                                                  {conv.messages[conv.messages.length - 1]?.body}
                                              </span>
                                          </div>

                                          <div className="flex items-center justify-end w-[120px] text-xs font-medium text-slate-500 group-hover:hidden">
                                              {formatTime(conv.lastMessageAt)}
                                          </div>

                                          {/* Hover Actions */}
                                          <div className="hidden group-hover:flex items-center justify-end w-[120px] gap-2">
                                              <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600" title="Archive"><Archive size={16} /></button>
                                              <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600" title="Delete"><Trash2 size={16} /></button>
                                              <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600" title="Mark as Read"><Mail size={16} /></button>
                                              <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600" title="Snooze"><Clock size={16} /></button>
                                          </div>
                                      </div>
                                  );
                              })}
                          </div>
                      )}
                  </div>
              )}

              {/* CONVERSATION VIEW */}
              {selectedConversation && (
                  <div className="flex-1 flex flex-col h-full bg-white relative">
                      
                      {/* Thread Title Area */}
                      <div className="px-8 py-5 border-b border-transparent">
                          <div className="flex items-start justify-between">
                              <div className="flex-1">
                                  <h2 className="text-xl font-normal text-slate-900 flex items-center gap-3">
                                      {selectedConversation.subject}
                                      <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded uppercase tracking-wide">Inbox</span>
                                      {selectedConversation.campaignName && (
                                          <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded uppercase tracking-wide truncate max-w-[150px]">
                                              {selectedConversation.campaignName}
                                          </span>
                                      )}
                                  </h2>
                              </div>
                              <div className="flex items-center gap-4">
                                  <button 
                                    onClick={() => setShowRightPanel(!showRightPanel)}
                                    className={`p-2 rounded-full transition-colors ${showRightPanel ? 'bg-indigo-50 text-indigo-600' : 'hover:bg-slate-100 text-slate-400'}`}
                                  >
                                      {showRightPanel ? <Menu size={20} className="rotate-180" /> : <Menu size={20} />}
                                  </button>
                              </div>
                          </div>
                      </div>

                      {/* Messages Thread */}
                      <div className="flex-1 overflow-y-auto px-8 pb-4 custom-scrollbar">
                          {selectedConversation.messages.map((msg, index) => (
                              <div key={msg.id} className="mb-6 group">
                                  <div className="flex items-start gap-4">
                                      {/* Avatar */}
                                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0 mt-1 ${msg.sender === 'user' ? 'bg-indigo-600' : selectedConversation.leadAvatarColor}`}>
                                          {msg.sender === 'user' ? 'ME' : selectedConversation.leadInitials}
                                      </div>
                                      
                                      <div className="flex-1 min-w-0">
                                          {/* Message Header */}
                                          <div className="flex items-baseline justify-between mb-1">
                                              <div className="flex items-baseline gap-2">
                                                  <span className="font-bold text-slate-900 text-sm">
                                                      {msg.sender === 'user' ? 'Me' : selectedConversation.leadName}
                                                  </span>
                                                  <span className="text-xs text-slate-500">
                                                      &lt;{msg.sender === 'user' ? 'me@zakvibe.com' : 'lead@company.com'}&gt;
                                                  </span>
                                              </div>
                                              <div className="flex items-center gap-4">
                                                  <span className="text-xs text-slate-500">{formatTime(msg.timestamp)}</span>
                                                  <div className="hidden group-hover:flex items-center gap-2 text-slate-400">
                                                      <button className="hover:text-slate-600"><Star size={14} /></button>
                                                      <button className="hover:text-slate-600"><Reply size={14} /></button>
                                                      <button className="hover:text-slate-600"><MoreVertical size={14} /></button>
                                                  </div>
                                              </div>
                                          </div>
                                          
                                          {/* Message Body */}
                                          <div className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                                              {msg.body}
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          ))}
                          <div ref={messagesEndRef} />
                      </div>

                      {/* Reply Box Area */}
                      <div className="px-8 pb-8 pt-2">
                          <div className="flex gap-4">
                              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-sm shrink-0">ME</div>
                              <div className="flex-1 border border-slate-200 rounded-lg shadow-sm bg-white hover:shadow-md transition-shadow">
                                  {/* Formatting Toolbar */}
                                  {replyText && (
                                      <div className="flex items-center gap-1 p-2 border-b border-slate-100 bg-slate-50 rounded-t-lg">
                                          <button className="p-1 hover:bg-slate-200 rounded"><RotateCcw size={14} className="text-slate-500" /></button>
                                          <div className="h-4 w-px bg-slate-300 mx-1"></div>
                                          <button className="p-1 hover:bg-slate-200 rounded font-bold text-slate-600 text-xs">B</button>
                                          <button className="p-1 hover:bg-slate-200 rounded italic text-slate-600 text-xs">I</button>
                                          <button className="p-1 hover:bg-slate-200 rounded underline text-slate-600 text-xs">U</button>
                                      </div>
                                  )}
                                  
                                  <textarea 
                                    value={replyText}
                                    onChange={(e) => setReplyText(e.target.value)}
                                    placeholder="Reply to this conversation..."
                                    className={`w-full p-4 text-sm text-slate-800 focus:outline-none bg-transparent resize-none ${replyText ? 'min-h-[120px]' : 'min-h-[60px]'}`}
                                  />
                                  
                                  <div className="flex items-center justify-between p-2">
                                      <div className="flex items-center gap-2 px-2">
                                          <button className="p-2 hover:bg-slate-100 rounded-full text-slate-500" title="Attach files"><Paperclip size={18} /></button>
                                          <button className="p-2 hover:bg-slate-100 rounded-full text-slate-500" title="Insert Link"><div className="rotate-45"><ArrowLeft size={18} className="rotate-180" /></div></button>
                                          <button className="p-2 hover:bg-slate-100 rounded-full text-slate-500" title="Insert Emoji"><Smile size={18} /></button>
                                          <button className="p-2 hover:bg-slate-100 rounded-full text-slate-500" title="Insert Photo"><ImageIcon size={18} /></button>
                                      </div>
                                      <div className="flex items-center gap-2">
                                          <button onClick={() => setReplyText('')} className="p-2 hover:bg-slate-100 rounded text-slate-500"><Trash2 size={16} /></button>
                                          <button 
                                            onClick={handleSendReply}
                                            disabled={!replyText.trim()}
                                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md font-bold text-sm disabled:opacity-50 transition-colors flex items-center gap-2"
                                          >
                                              Send <Send size={14} />
                                          </button>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </div>

                  </div>
              )}

              {/* 3. RIGHT SIDEBAR (Context) */}
              {selectedConversation && showRightPanel && (
                  <div className="w-80 border-l border-slate-200 bg-white flex flex-col overflow-y-auto animate-in slide-in-from-right duration-300">
                      
                      <div className="p-6 text-center border-b border-slate-100">
                          <div className={`w-20 h-20 mx-auto rounded-full ${selectedConversation.leadAvatarColor} flex items-center justify-center text-3xl font-bold text-white shadow-md mb-4`}>
                              {selectedConversation.leadInitials}
                          </div>
                          <h2 className="text-xl font-bold text-slate-900">{selectedConversation.leadName}</h2>
                          <p className="text-sm text-slate-500 mt-1">
                              {selectedConversation.leadSource === 'email' ? 'Direct Contact' : 'VP of Engineering'}
                          </p>
                          <div className="flex justify-center gap-4 mt-4">
                              <button className="p-2 bg-slate-100 rounded-full hover:bg-indigo-100 hover:text-indigo-600 transition-colors"><Mail size={18} /></button>
                              <button className="p-2 bg-slate-100 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-colors"><Clock size={18} /></button>
                              <button className="p-2 bg-slate-100 rounded-full hover:bg-emerald-100 hover:text-emerald-600 transition-colors"><MoreHorizontal size={18} /></button>
                          </div>
                      </div>

                      <div className="p-6 space-y-6">
                          {/* Deal Info */}
                          <div>
                              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Deal Information</h4>
                              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                                  <div className="flex justify-between items-center text-sm">
                                      <span className="text-slate-500">Opportunity</span>
                                      <span className="font-bold text-emerald-600">{selectedConversation.opportunityScore}/100</span>
                                  </div>
                                  <div className="flex justify-between items-center text-sm">
                                      <span className="text-slate-500">Stage</span>
                                      <span className="font-bold text-slate-800">Discovery</span>
                                  </div>
                                  <div className="flex justify-between items-center text-sm">
                                      <span className="text-slate-500">Value</span>
                                      <span className="font-bold text-slate-800">$12,500</span>
                                  </div>
                              </div>
                          </div>

                          {/* Quick Actions */}
                          <div>
                              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Quick Actions</h4>
                              <div className="space-y-2">
                                  <button 
                                    onClick={() => handleAction('won')}
                                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg transition-colors"
                                  >
                                      <Trophy size={16} /> Mark as Won
                                  </button>
                                  <button 
                                    onClick={() => handleAction('stop')}
                                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-rose-50 hover:text-rose-700 rounded-lg transition-colors"
                                  >
                                      <AlertCircle size={16} /> Stop Sequence
                                  </button>
                                  <button 
                                    onClick={() => handleAction('readd')}
                                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors"
                                  >
                                      <RefreshCw size={16} /> Re-enroll
                                  </button>
                              </div>
                          </div>

                          {/* About */}
                          <div>
                              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">About</h4>
                              <p className="text-sm text-slate-600 leading-relaxed">
                                  {selectedConversation.leadSource === 'email' 
                                    ? 'Contact created via direct email.' 
                                    : 'Leading provider of enterprise software solutions. Recently raised Series B funding.'}
                              </p>
                          </div>
                      </div>

                  </div>
              )}

          </div>
      </div>

    </div>

    {/* COMPOSE MODAL (Gmail Style Bottom Right) */}
    {isComposeOpen && (
       <div className="fixed bottom-0 right-20 z-50 animate-in slide-in-from-bottom-10 duration-300">
         <div className="bg-white w-[500px] rounded-t-xl shadow-2xl border border-slate-300 flex flex-col h-[600px]">
            {/* Header */}
            <div className="flex justify-between items-center px-4 py-3 bg-slate-900 text-white rounded-t-xl cursor-pointer">
              <h3 className="font-bold text-sm">New Message</h3>
              <div className="flex items-center gap-3">
                  <button className="hover:text-slate-300"><MoreHorizontal size={14} /></button>
                  <button onClick={() => setIsComposeOpen(false)} className="hover:text-slate-300"><X size={14} /></button>
              </div>
            </div>
            
            {/* Body */}
            <div className="flex-1 flex flex-col p-2">
               <div className="border-b border-slate-100 flex items-center px-2">
                  <span className="text-sm text-slate-500 mr-2">To</span>
                  <input 
                     list="contacts"
                     className="w-full py-2 text-sm focus:outline-none bg-white text-slate-700"
                     value={composeRecipient}
                     onChange={(e) => setComposeRecipient(e.target.value)}
                     placeholder="Recipients"
                  />
                  <datalist id="contacts">
                     {leads.map(lead => (
                        <option key={lead.id} value={lead.email || lead.name}>{lead.name}</option>
                     ))}
                  </datalist>
               </div>
               
               <div className="border-b border-slate-100">
                  <input 
                    type="text"
                    value={composeSubject}
                    onChange={(e) => setComposeSubject(e.target.value)}
                    className="w-full py-2 px-2 text-sm focus:outline-none placeholder-slate-400"
                    placeholder="Subject"
                  />
               </div>

               <textarea 
                 value={composeBody}
                 onChange={(e) => setComposeBody(e.target.value)}
                 className="flex-1 w-full p-2 text-sm focus:outline-none resize-none placeholder-slate-400 mt-2"
               />
            </div>

            {/* Footer */}
            <div className="p-3 flex items-center justify-between border-t border-slate-100">
               <div className="flex items-center gap-2">
                   <button 
                      onClick={handleSendNewMessage}
                      disabled={isSending || !composeRecipient}
                      className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-full shadow-sm flex items-center gap-2 disabled:opacity-50 transition-colors"
                   >
                       {isSending ? 'Sending...' : 'Send'}
                   </button>
                   <div className="flex items-center gap-1 text-slate-500 ml-2">
                       <button className="p-2 hover:bg-slate-100 rounded-full"><Paperclip size={18} /></button>
                       <button className="p-2 hover:bg-slate-100 rounded-full"><ImageIcon size={18} /></button>
                       <button className="p-2 hover:bg-slate-100 rounded-full"><Smile size={18} /></button>
                   </div>
               </div>
               <button onClick={() => setIsComposeOpen(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-500">
                   <Trash2 size={16} />
               </button>
            </div>
         </div>
       </div>
    )}
    </>
  );
};

export default Inbox;

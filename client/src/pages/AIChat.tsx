import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const QUICK_PROMPTS = [
    { label: '🐔 Poultry Feed Ratios', prompt: 'What are the optimal feed ratios for broiler chickens at different growth stages?' },
    { label: '🌿 Pest Control', prompt: 'What are organic pest control methods for common crop diseases?' },
    { label: '💉 Vaccination Schedule', prompt: 'What is the recommended vaccination schedule for layer chickens?' },
    { label: '📊 Mortality Analysis', prompt: 'What are common causes of high mortality in poultry farms and how to prevent them?' },
    { label: '🌾 Soil Health', prompt: 'How can I improve soil health before planting season?' },
    { label: '💧 Water Management', prompt: 'What are best practices for water management in poultry houses?' },
];

const AIChat = () => {
    const { user } = useAuth();
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const messagesEnd = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    const scrollToBottom = () => {
        messagesEnd.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => { scrollToBottom(); }, [messages]);

    const sendMessage = async (text?: string) => {
        const msg = text || input.trim();
        if (!msg || loading) return;

        const userMsg: Message = {
            id: crypto.randomUUID(),
            role: 'user',
            content: msg,
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);
        setError('');

        try {
            const res = await fetch(`${API}/ai/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: msg }),
            });

            if (!res.ok) {
                const data = await res.json().catch(() => null);
                throw new Error(data?.error || `Server error (${res.status})`);
            }

            const data = await res.json();

            const assistantMsg: Message = {
                id: crypto.randomUUID(),
                role: 'assistant',
                content: data.response,
                timestamp: new Date(),
            };

            setMessages(prev => [...prev, assistantMsg]);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
            inputRef.current?.focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const clearChat = () => {
        setMessages([]);
        setError('');
    };

    // Simple markdown-like formatting for AI responses
    const formatContent = (text: string) => {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code class="bg-dark-500 px-1 py-0.5 rounded text-accent text-[11px] font-mono">$1</code>')
            .replace(/^### (.*$)/gm, '<h4 class="text-white font-bold text-sm mt-3 mb-1">$1</h4>')
            .replace(/^## (.*$)/gm, '<h3 class="text-white font-bold text-base mt-3 mb-1">$1</h3>')
            .replace(/^# (.*$)/gm, '<h2 class="text-white font-bold text-lg mt-3 mb-1">$1</h2>')
            .replace(/^\* (.*$)/gm, '<li class="ml-4 list-disc text-gray-300">$1</li>')
            .replace(/^- (.*$)/gm, '<li class="ml-4 list-disc text-gray-300">$1</li>')
            .replace(/^\d+\. (.*$)/gm, '<li class="ml-4 list-decimal text-gray-300">$1</li>')
            .replace(/\n/g, '<br/>');
    };

    return (
        <div className="flex flex-col h-[calc(100vh-8rem)]">
            {/* ═══════ HEADER ═══════ */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-sm bg-accent/10 border border-accent/30 flex items-center justify-center">
                        <svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <circle cx="12" cy="12" r="3" />
                            <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                        </svg>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-white uppercase tracking-wider">
                            AI Farm Advisor
                        </h1>
                        <p className="mono-label mt-0.5">GEMINI-POWERED AGRICULTURAL INTELLIGENCE</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5">
                        <span className="status-dot-online"></span>
                        <span className="font-mono text-[10px] text-gray-500">ONLINE</span>
                    </div>
                    {messages.length > 0 && (
                        <button onClick={clearChat} className="px-2.5 py-1.5 font-mono text-[10px] text-gray-500 border border-dark-300/30 rounded-sm hover:text-gray-300 hover:border-dark-300/50 transition-all uppercase tracking-wider">
                            Clear
                        </button>
                    )}
                </div>
            </div>

            {/* ═══════ CHAT AREA ═══════ */}
            <div className="flex-1 tech-card overflow-y-auto mb-4 p-0">
                {/* Welcome / Empty State */}
                {messages.length === 0 && (
                    <div className="p-6">
                        <div className="text-center mb-6 pt-4">
                            <div className="w-16 h-16 mx-auto rounded-full bg-accent/5 border border-accent/20 flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-accent opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                                    <circle cx="12" cy="12" r="3" />
                                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                                </svg>
                            </div>
                            <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-1">
                                Agricultural Intelligence System
                            </h2>
                            <p className="font-mono text-[11px] text-gray-500 max-w-md mx-auto">
                                Ask about crop management, livestock health, pest control, feed optimization, or any farming challenge.
                            </p>
                        </div>

                        {/* Quick Prompts */}
                        <div className="grid grid-cols-2 gap-2 max-w-lg mx-auto">
                            {QUICK_PROMPTS.map((q, i) => (
                                <button
                                    key={i}
                                    onClick={() => sendMessage(q.prompt)}
                                    className="text-left p-3 border border-dark-300/20 rounded-sm bg-dark-600/30 hover:bg-dark-600/60 hover:border-accent/30 transition-all group"
                                >
                                    <span className="text-sm">{q.label.split(' ')[0]}</span>
                                    <p className="font-mono text-[10px] text-gray-500 group-hover:text-gray-300 mt-1 leading-relaxed">
                                        {q.label.split(' ').slice(1).join(' ')}
                                    </p>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Messages */}
                {messages.length > 0 && (
                    <div className="p-4 space-y-4">
                        {messages.map(msg => (
                            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] ${msg.role === 'user' ? 'order-2' : 'order-1'}`}>
                                    {/* Sender label */}
                                    <div className={`flex items-center gap-1.5 mb-1 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                                        {msg.role === 'assistant' && (
                                            <span className="w-4 h-4 rounded-sm bg-accent/20 flex items-center justify-center">
                                                <svg className="w-2.5 h-2.5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <circle cx="12" cy="12" r="3" />
                                                </svg>
                                            </span>
                                        )}
                                        <span className="font-mono text-[10px] text-gray-600 uppercase">
                                            {msg.role === 'user' ? (user?.name || 'You') : 'FARMMY AI'}
                                        </span>
                                        <span className="font-mono text-[9px] text-gray-700">
                                            {msg.timestamp.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>

                                    {/* Message bubble */}
                                    <div className={`rounded-sm px-4 py-3 ${msg.role === 'user'
                                            ? 'bg-accent/10 border border-accent/20 text-white'
                                            : 'bg-dark-600/40 border border-dark-300/15 text-gray-300'
                                        }`}>
                                        {msg.role === 'user' ? (
                                            <p className="font-mono text-xs leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                                        ) : (
                                            <div
                                                className="font-mono text-xs leading-relaxed ai-response"
                                                dangerouslySetInnerHTML={{ __html: formatContent(msg.content) }}
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Loading indicator */}
                        {loading && (
                            <div className="flex justify-start">
                                <div className="max-w-[80%]">
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <span className="w-4 h-4 rounded-sm bg-accent/20 flex items-center justify-center">
                                            <svg className="w-2.5 h-2.5 text-accent animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <circle cx="12" cy="12" r="3" />
                                            </svg>
                                        </span>
                                        <span className="font-mono text-[10px] text-gray-600 uppercase">FARMMY AI</span>
                                    </div>
                                    <div className="bg-dark-600/40 border border-dark-300/15 rounded-sm px-4 py-3">
                                        <div className="flex items-center gap-2">
                                            <div className="flex gap-1">
                                                <div className="w-1.5 h-1.5 rounded-full bg-accent/60 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                                <div className="w-1.5 h-1.5 rounded-full bg-accent/60 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                                <div className="w-1.5 h-1.5 rounded-full bg-accent/60 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                            </div>
                                            <span className="font-mono text-[10px] text-gray-500">ANALYZING...</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEnd} />
                    </div>
                )}
            </div>

            {/* ═══════ ERROR ═══════ */}
            {error && (
                <div className="badge-red w-full justify-center py-2 mb-3">
                    <span className="text-xs">⚠ {error}</span>
                    <button onClick={() => setError('')} className="ml-2 text-red-300 hover:text-white">✕</button>
                </div>
            )}

            {/* ═══════ INPUT ═══════ */}
            <div className="tech-card p-0">
                <div className="flex items-end gap-3 p-3">
                    <div className="flex-1 relative">
                        <textarea
                            ref={inputRef}
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Ask about crops, livestock, pest control, feed management..."
                            className="input-tech w-full resize-none min-h-[40px] max-h-[120px] py-2.5 pr-12"
                            rows={1}
                            disabled={loading}
                        />
                        <span className="absolute bottom-2 right-3 font-mono text-[9px] text-gray-600">
                            ENTER ↵
                        </span>
                    </div>
                    <button
                        onClick={() => sendMessage()}
                        disabled={!input.trim() || loading}
                        className="btn-accent px-4 py-2.5 flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
                    >
                        {loading ? (
                            <div className="w-4 h-4 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                        ) : (
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                            </svg>
                        )}
                        Send
                    </button>
                </div>
                <div className="px-3 pb-2 flex items-center justify-between">
                    <span className="font-mono text-[9px] text-gray-700">
                        POWERED BY GOOGLE GEMINI · {messages.filter(m => m.role === 'user').length} QUERIES THIS SESSION
                    </span>
                    <span className="font-mono text-[9px] text-gray-700">
                        FARMMY AI v1.0
                    </span>
                </div>
            </div>
        </div>
    );
};

export default AIChat;

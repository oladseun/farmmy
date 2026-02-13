import { useState } from 'react'

export default function AIAssistant() {
    const [message, setMessage] = useState('')
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hello! I\'m your AI farming assistant. Ask me anything about crop recommendations, pest control, or farm management!' }
    ])

    const handleSend = async () => {
        if (!message.trim()) return

        const userMessage = { role: 'user', content: message }
        setMessages([...messages, userMessage])
        setMessage('')

        // TODO: Integrate with Gemini API
        setTimeout(() => {
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: 'AI integration coming soon! This will provide crop recommendations, pest identification, and farming advice using Google Gemini.'
            }])
        }, 1000)
    }

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">AI Assistant</h1>
                <p className="text-gray-500 mt-1">Get intelligent farming recommendations powered by AI</p>
            </div>

            <div className="card flex-1 flex flex-col">
                <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                    {messages.map((msg, idx) => (
                        <div
                            key={idx}
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-[70%] rounded-lg px-4 py-3 ${msg.role === 'user'
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-gray-100 text-gray-900'
                                    }`}
                            >
                                <p className="text-sm">{msg.content}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex gap-2 border-t border-gray-200 pt-4">
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask about crops, livestock, weather..."
                        className="input-field"
                    />
                    <button onClick={handleSend} className="btn-primary whitespace-nowrap">
                        Send 🚀
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="card !p-4 bg-primary-50 border-primary-200">
                    <p className="text-sm font-semibold text-primary-900">🌾 Crop Recommendations</p>
                    <p className="text-xs text-primary-700 mt-1">Get AI-powered crop suggestions based on soil and weather</p>
                </div>
                <div className="card !p-4 bg-primary-50 border-primary-200">
                    <p className="text-sm font-semibold text-primary-900">🐛 Pest Identification</p>
                    <p className="text-xs text-primary-700 mt-1">Upload photos to identify pests and diseases</p>
                </div>
                <div className="card !p-4 bg-primary-50 border-primary-200">
                    <p className="text-sm font-semibold text-primary-900">📊 Farm Analytics</p>
                    <p className="text-xs text-primary-700 mt-1">Get insights and predictions for better yields</p>
                </div>
            </div>
        </div>
    )
}

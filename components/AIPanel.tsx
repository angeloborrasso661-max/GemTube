
import React, { useState, useEffect } from 'react';
import { Sparkles, Brain, Send, Loader2 } from 'lucide-react';
import { generateVideoSummary, askAboutVideo } from '../services/geminiService';
import { Video } from '../types';

interface AIPanelProps {
  video: Video;
}

const AIPanel: React.FC<AIPanelProps> = ({ video }) => {
  const [summary, setSummary] = useState<string>('');
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatResponse, setChatResponse] = useState<string>('');
  const [loadingChat, setLoadingChat] = useState(false);

  const handleGetSummary = async () => {
    setLoadingSummary(true);
    try {
      const res = await generateVideoSummary(video.title, video.description);
      setSummary(res || 'Could not generate summary.');
    } catch (error) {
      setSummary('Failed to fetch summary. Please check your API key.');
    } finally {
      setLoadingSummary(false);
    }
  };

  const handleChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    setLoadingChat(true);
    setChatResponse('');
    try {
      const res = await askAboutVideo(chatInput, `Video Title: ${video.title}. Description: ${video.description}`);
      setChatResponse(res || 'No response from AI.');
    } catch (error) {
      setChatResponse('Error occurred while asking AI.');
    } finally {
      setLoadingChat(false);
      setChatInput('');
    }
  };

  useEffect(() => {
    setSummary('');
    setChatResponse('');
  }, [video.id]);

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="text-indigo-600" size={20} />
        <h3 className="font-bold text-lg text-indigo-900">GemTube AI Copilot</h3>
      </div>

      <div className="space-y-6">
        {/* Summary Section */}
        <div>
          {!summary && !loadingSummary ? (
            <button 
              onClick={handleGetSummary}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm text-sm font-medium"
            >
              <Brain size={16} />
              Generate Smart Summary
            </button>
          ) : (
            <div className="bg-white/60 p-4 rounded-xl border border-indigo-50">
              <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">Video Summary</h4>
              {loadingSummary ? (
                <div className="flex items-center gap-2 text-indigo-500 py-2">
                  <Loader2 className="animate-spin" size={16} />
                  <span className="text-sm">Thinking...</span>
                </div>
              ) : (
                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{summary}</p>
              )}
            </div>
          )}
        </div>

        {/* Chat Section */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-gray-700">Ask something about this video</h4>
          <form onSubmit={handleChat} className="relative">
            <input 
              type="text"
              placeholder="e.g. What are the key timestamps?"
              className="w-full bg-white border border-indigo-100 rounded-xl px-4 py-3 pr-12 text-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none shadow-inner"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              disabled={loadingChat}
            />
            <button 
              type="submit"
              disabled={loadingChat || !chatInput}
              className="absolute right-2 top-1.5 p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg disabled:opacity-30 transition-all"
            >
              <Send size={18} />
            </button>
          </form>

          {loadingChat && (
            <div className="flex items-center gap-2 text-indigo-500 py-2">
              <Loader2 className="animate-spin" size={16} />
              <span className="text-sm italic">Gemini is processing...</span>
            </div>
          )}

          {chatResponse && (
            <div className="bg-indigo-900/5 p-4 rounded-xl border border-indigo-100">
              <p className="text-gray-800 text-sm leading-relaxed">{chatResponse}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIPanel;

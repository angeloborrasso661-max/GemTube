
import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import VideoCard from './components/VideoCard';
import AIPanel from './components/AIPanel';
import { MOCK_VIDEOS, CATEGORIES } from './constants';
import { Video, Comment } from './types';
// Fix: Add missing Search icon to lucide-react imports
import { ThumbsUp, ThumbsDown, Share2, MoreHorizontal, MessageSquare, ListFilter, Search } from 'lucide-react';
import { generateSmartComments } from './services/geminiService';

const App: React.FC = () => {
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loadingComments, setLoadingComments] = useState(false);

  // Sync state with hash for simple routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/v/', '');
      if (hash) {
        setSelectedVideoId(hash);
      } else {
        setSelectedVideoId(null);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const selectedVideo = useMemo(() => 
    MOCK_VIDEOS.find(v => v.id === selectedVideoId), 
  [selectedVideoId]);

  const filteredVideos = useMemo(() => {
    return MOCK_VIDEOS.filter(video => {
      const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          video.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || video.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    if (selectedVideo) {
      fetchComments();
    }
  }, [selectedVideoId]);

  const fetchComments = async () => {
    setLoadingComments(true);
    try {
      const aiComments = await generateSmartComments(selectedVideo?.title || '');
      setComments(aiComments);
    } catch (e) {
      setComments([]);
    } finally {
      setLoadingComments(false);
    }
  };

  const navigateToVideo = (id: string) => {
    window.location.hash = `#/v/${id}`;
    window.scrollTo(0, 0);
  };

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="min-h-screen bg-white">
      <Navbar onSearch={setSearchQuery} toggleSidebar={toggleSidebar} />
      
      <div className="pt-14 flex">
        <Sidebar isOpen={sidebarOpen} />

        <main className={`flex-1 transition-all duration-300 ${sidebarOpen && !selectedVideoId ? 'lg:ml-64' : ''}`}>
          
          {/* CATEGORY BAR (Home Only) */}
          {!selectedVideoId && (
            <div className="sticky top-14 z-30 bg-white/95 backdrop-blur-sm px-4 py-3 flex gap-3 overflow-x-auto border-b border-gray-50 no-scrollbar">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === cat ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {selectedVideoId && selectedVideo ? (
            /* VIDEO PLAYER VIEW */
            <div className="max-w-[1700px] mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                {/* Player */}
                <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/5">
                  <video 
                    src={selectedVideo.videoUrl} 
                    controls 
                    autoPlay 
                    className="w-full h-full"
                    poster={selectedVideo.thumbnail}
                  />
                </div>

                {/* Info */}
                <div className="space-y-3">
                  <h1 className="text-xl lg:text-2xl font-bold leading-tight">{selectedVideo.title}</h1>
                  
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={selectedVideo.authorAvatar} className="w-10 h-10 rounded-full object-cover" alt="" />
                      <div>
                        <h4 className="font-bold text-base leading-none">{selectedVideo.author}</h4>
                        <span className="text-gray-500 text-xs">2.4M subscribers</span>
                      </div>
                      <button className="ml-4 px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
                        Subscribe
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                        <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-200 transition-colors border-r border-gray-200 text-sm font-medium">
                          <ThumbsUp size={18} /> 42K
                        </button>
                        <button className="px-4 py-2 hover:bg-gray-200 transition-colors text-sm font-medium">
                          <ThumbsDown size={18} />
                        </button>
                      </div>
                      <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors text-sm font-medium border border-gray-200">
                        <Share2 size={18} /> Share
                      </button>
                      <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors border border-gray-200">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="bg-gray-100 p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-line">
                  <div className="font-bold flex gap-4 mb-2">
                    <span>{selectedVideo.views}</span>
                    <span>{selectedVideo.postedAt}</span>
                  </div>
                  <p>{selectedVideo.description}</p>
                </div>

                {/* Comments Section */}
                <div className="pt-4">
                  <div className="flex items-center gap-4 mb-6">
                    <h3 className="text-lg font-bold">Comments</h3>
                    <button className="flex items-center gap-1 text-sm font-medium text-gray-600">
                      <ListFilter size={18} /> Sort by
                    </button>
                  </div>
                  
                  <div className="flex gap-4 mb-8">
                    <div className="w-10 h-10 rounded-full bg-purple-600 flex-shrink-0 flex items-center justify-center text-white">JD</div>
                    <div className="flex-1 border-b border-gray-200 focus-within:border-gray-900 transition-colors pb-1">
                      <input 
                        type="text" 
                        placeholder="Add a comment..." 
                        className="w-full bg-transparent outline-none text-sm py-1"
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    {loadingComments ? (
                      <div className="flex flex-col items-center py-8 text-gray-400 gap-2">
                        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-sm font-medium">AI is simulating community buzz...</p>
                      </div>
                    ) : comments.map((comment, i) => (
                      <div key={i} className="flex gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                        <img src={`https://picsum.photos/seed/${comment.author}/100/100`} className="w-10 h-10 rounded-full object-cover" alt="" />
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs">@{comment.author.toLowerCase().replace(' ', '')}</span>
                            <span className="text-gray-500 text-[11px]">{comment.time}</span>
                          </div>
                          <p className="text-sm text-gray-800">{comment.text}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <button className="flex items-center gap-1 text-gray-500 text-xs hover:text-black">
                              <ThumbsUp size={14} /> {comment.likes}
                            </button>
                            <button className="text-gray-500 text-xs hover:text-black">
                              <ThumbsDown size={14} />
                            </button>
                            <button className="text-xs font-bold text-gray-600 hover:text-black">Reply</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar: AI Tools & Suggestions */}
              <div className="space-y-6">
                <AIPanel video={selectedVideo} />
                
                <div className="space-y-4">
                  <h3 className="font-bold text-sm text-gray-500 uppercase tracking-widest px-1">Suggested for you</h3>
                  {MOCK_VIDEOS.filter(v => v.id !== selectedVideoId).map(video => (
                    <div 
                      key={video.id} 
                      className="flex gap-3 group cursor-pointer"
                      onClick={() => navigateToVideo(video.id)}
                    >
                      <div className="relative w-40 aspect-video rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <img src={video.thumbnail} className="w-full h-full object-cover group-hover:scale-110 duration-500" alt="" />
                        <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[10px] px-1 rounded">
                          {video.duration}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold line-clamp-2 leading-tight mb-1 group-hover:text-red-600 transition-colors">
                          {video.title}
                        </h4>
                        <p className="text-xs text-gray-500">{video.author}</p>
                        <div className="flex items-center text-[11px] text-gray-400 mt-1">
                          <span>{video.views}</span>
                          <span className="mx-1">•</span>
                          <span>{video.postedAt}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* HOME GRID VIEW */
            <div className="p-4 sm:p-6">
              {filteredVideos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
                  {filteredVideos.map(video => (
                    <VideoCard key={video.id} video={video} onClick={navigateToVideo} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-32 text-gray-400">
                  <div className="bg-gray-100 p-8 rounded-full mb-4">
                    <Search size={48} className="opacity-20" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">No results found</h3>
                  <p className="text-sm">Try different keywords or filters</p>
                  <button 
                    onClick={() => {setSearchQuery(''); setSelectedCategory('All');}}
                    className="mt-4 text-red-600 font-bold hover:underline"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;

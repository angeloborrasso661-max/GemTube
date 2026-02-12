
import React from 'react';
import { Video } from '../types';
import { MoreVertical } from 'lucide-react';

interface VideoCardProps {
  video: Video;
  onClick: (id: string) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onClick }) => {
  return (
    <div 
      className="flex flex-col gap-3 group cursor-pointer animate-in fade-in slide-in-from-bottom-2 duration-500"
      onClick={() => onClick(video.id)}
    >
      <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-300"
        />
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[11px] font-medium px-1.5 py-0.5 rounded">
          {video.duration}
        </div>
      </div>
      
      <div className="flex gap-3">
        <img 
          src={video.authorAvatar} 
          alt={video.author}
          className="w-9 h-9 rounded-full object-cover flex-shrink-0"
        />
        <div className="flex flex-col flex-1 min-w-0">
          <h3 className="font-semibold text-sm line-clamp-2 leading-tight mb-1 group-hover:text-red-600 transition-colors">
            {video.title}
          </h3>
          <p className="text-gray-500 text-[13px] hover:text-gray-700">{video.author}</p>
          <div className="flex items-center text-gray-500 text-[13px]">
            <span>{video.views}</span>
            <span className="mx-1">•</span>
            <span>{video.postedAt}</span>
          </div>
        </div>
        <button className="flex-shrink-0 opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-100 rounded-full transition-all self-start">
          <MoreVertical size={18} />
        </button>
      </div>
    </div>
  );
};

export default VideoCard;

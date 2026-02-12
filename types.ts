
export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  author: string;
  authorAvatar: string;
  views: string;
  postedAt: string;
  description: string;
  category: string;
  duration: string;
}

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  likes: number;
  time: string;
}

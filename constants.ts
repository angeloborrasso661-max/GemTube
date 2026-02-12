
import { Video } from './types';

export const CATEGORIES = [
  "All", "Gaming", "Music", "Tech", "Live", "Programming", "Science", "Nature", "Cooking", "Art"
];

export const MOCK_VIDEOS: Video[] = [
  {
    id: "1",
    title: "Building a Future with Gemini 3.0",
    thumbnail: "https://picsum.photos/seed/gemini/800/450",
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    author: "Google DeepMind",
    authorAvatar: "https://picsum.photos/seed/deepmind/100/100",
    views: "1.2M views",
    postedAt: "2 hours ago",
    duration: "10:15",
    category: "Tech",
    description: "Explore how the next generation of multimodal AI is transforming the way we interact with technology. From coding to creative writing, Gemini 3.0 is a game changer."
  },
  {
    id: "2",
    title: "The Ultimate Guide to React 19",
    thumbnail: "https://picsum.photos/seed/react/800/450",
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    author: "Code Masters",
    authorAvatar: "https://picsum.photos/seed/coder/100/100",
    views: "450K views",
    postedAt: "1 day ago",
    duration: "25:30",
    category: "Programming",
    description: "React 19 is finally here! We dive deep into the new compiler, server components, and how to optimize your applications for the next decade."
  },
  {
    id: "3",
    title: "Beautiful Landscapes of Norway",
    thumbnail: "https://picsum.photos/seed/norway/800/450",
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    author: "Nature Hub",
    authorAvatar: "https://picsum.photos/seed/nature/100/100",
    views: "89K views",
    postedAt: "5 hours ago",
    duration: "05:12",
    category: "Nature",
    description: "Experience the breathtaking fjords and mountains of Norway in stunning 4K. A peaceful journey through some of the earth's most beautiful spots."
  },
  {
    id: "4",
    title: "Gaming Revolution: Next-Gen Graphics",
    thumbnail: "https://picsum.photos/seed/game/800/450",
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    author: "Pixel Play",
    authorAvatar: "https://picsum.photos/seed/pixel/100/100",
    views: "2.5M views",
    postedAt: "3 days ago",
    duration: "15:45",
    category: "Gaming",
    description: "Testing the latest ray-tracing capabilities in upcoming AAA titles. Is this the end of the uncanny valley?"
  },
  {
    id: "5",
    title: "How to Cook the Perfect Risotto",
    thumbnail: "https://picsum.photos/seed/food/800/450",
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    author: "Chef's Table",
    authorAvatar: "https://picsum.photos/seed/chef/100/100",
    views: "15K views",
    postedAt: "10 hours ago",
    duration: "12:20",
    category: "Cooking",
    description: "Creamy, rich, and full of flavor. Join us as we master the art of Italian risotto with seasonal ingredients."
  },
  {
    id: "6",
    title: "Space Exploration: Mars 2030",
    thumbnail: "https://picsum.photos/seed/space/800/450",
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    author: "Cosmos Daily",
    authorAvatar: "https://picsum.photos/seed/cosmos/100/100",
    views: "700K views",
    postedAt: "1 week ago",
    duration: "42:00",
    category: "Science",
    description: "What will it take for humans to walk on the Red Planet? We talk to NASA engineers about the upcoming missions."
  }
];

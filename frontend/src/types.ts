export interface Murmur {
  id: number;
  text: string;
  likeCount: number;
  userId: number;
  userName: string;
  createdAt: string;
}

export interface User {
  id: number;
  name: string;
  followCount: number;
  followerCount: number;
}

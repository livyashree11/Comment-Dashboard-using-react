
export interface Comment {
  postId?: number;
  id: number;
  name: string;
  email: string;
  body: string;
  isLocal?: boolean; 
}

export interface NewComment {
  name: string;
  email: string;
  body: string;
}

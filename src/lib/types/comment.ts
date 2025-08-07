// lib/types/comment.ts - 댓글 관련 TypeScript 타입 정의

export interface Comment {
  id: string
  movieId: string
  content: string
  author: string
  createdAt: string
}

export interface CommentFormData {
  content: string
  author: string
}

export interface CommentUpdateData {
  id: string
  content: string
}

// lib/utils/commentUtils.ts - 댓글 관련 유틸리티 함수들

import { Comment, CommentFormData, CommentUpdateData } from "@/lib/types/comment"

const COMMENTS_STORAGE_KEY = "movie_comments"

// 댓글 목록 가져오기
export const getComments = (movieId: string): Comment[] => {
  try {
    const storedComments = localStorage.getItem(COMMENTS_STORAGE_KEY)
    if (!storedComments) return []

    const allComments: Comment[] = JSON.parse(storedComments)
    return allComments.filter((comment) => comment.movieId === movieId)
  } catch (error) {
    console.error("댓글 로딩 오류:", error)
    return []
  }
}

// 댓글 추가
export const addComment = (movieId: string, commentData: CommentFormData): Comment => {
  try {
    const storedComments = localStorage.getItem(COMMENTS_STORAGE_KEY)
    const allComments: Comment[] = storedComments ? JSON.parse(storedComments) : []

    const newComment: Comment = {
      id: generateCommentId(),
      movieId,
      content: commentData.content,
      author: commentData.author || "익명",
      createdAt: new Date().toISOString(),
    }

    allComments.push(newComment)
    localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(allComments))

    return newComment
  } catch (error) {
    console.error("댓글 추가 오류:", error)
    throw new Error("댓글을 추가하는 중 오류가 발생했습니다.")
  }
}

// 댓글 수정
export const updateComment = (updateData: CommentUpdateData): Comment => {
  try {
    const storedComments = localStorage.getItem(COMMENTS_STORAGE_KEY)
    if (!storedComments) throw new Error("댓글을 찾을 수 없습니다.")

    const allComments: Comment[] = JSON.parse(storedComments)
    const commentIndex = allComments.findIndex((comment) => comment.id === updateData.id)

    if (commentIndex === -1) throw new Error("댓글을 찾을 수 없습니다.")

    allComments[commentIndex] = {
      ...allComments[commentIndex],
      content: updateData.content,
    }

    localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(allComments))
    return allComments[commentIndex]
  } catch (error) {
    console.error("댓글 수정 오류:", error)
    throw new Error("댓글을 수정하는 중 오류가 발생했습니다.")
  }
}

// 댓글 삭제
export const deleteComment = (commentId: string): void => {
  try {
    const storedComments = localStorage.getItem(COMMENTS_STORAGE_KEY)
    if (!storedComments) throw new Error("댓글을 찾을 수 없습니다.")

    const allComments: Comment[] = JSON.parse(storedComments)
    const filteredComments = allComments.filter((comment) => comment.id !== commentId)

    if (filteredComments.length === allComments.length) {
      throw new Error("댓글을 찾을 수 없습니다.")
    }

    localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(filteredComments))
  } catch (error) {
    console.error("댓글 삭제 오류:", error)
    throw new Error("댓글을 삭제하는 중 오류가 발생했습니다.")
  }
}

// 댓글 ID 생성
const generateCommentId = (): string => {
  return `comment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// 간단한 날짜 포맷팅
export const formatCommentDate = (dateString: string): string => {
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString("ko-KR")
  } catch (error) {
    return "알 수 없는 시간"
  }
}

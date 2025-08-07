'use client'

import { useState } from 'react'
import { Comment } from '@/lib/types/comment'
import {
  updateComment,
  deleteComment,
  formatCommentDate
} from '@/lib/utils/commentUtils'

interface CommentListProps {
  comments: Comment[]
  onCommentUpdate: () => void
  onCommentDelete: () => void
}

export default function CommentList ({
  comments,
  onCommentUpdate,
  onCommentDelete
}: CommentListProps) {
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null)
  const [editContent, setEditContent] = useState<string>('')

  const handleEditStart = (comment: Comment) => {
    setEditingCommentId(comment.id)
    setEditContent(comment.content)
  }

  const handleEditCancel = () => {
    setEditingCommentId(null)
    setEditContent('')
  }

  const handleEditSave = async (commentId: string) => {
    try {
      if (!editContent.trim()) {
        alert('댓글 내용을 입력해주세요.')
        return
      }

      await updateComment({ id: commentId, content: editContent.trim() })
      setEditingCommentId(null)
      setEditContent('')
      onCommentUpdate()
    } catch (error) {
      console.error('댓글 수정 오류:', error)
      alert('댓글 수정에 실패했습니다.')
    }
  }

  const handleDelete = async (commentId: string) => {
    try {
      if (confirm('정말로 이 댓글을 삭제하시겠습니까?')) {
        await deleteComment(commentId)
        onCommentDelete()
      }
    } catch (error) {
      console.error('댓글 삭제 오류:', error)
      alert('댓글 삭제에 실패했습니다.')
    }
  }

  if (comments.length === 0) {
    return (
      <div className='text-center py-8'>
        <p className='text-gray-400 text-lg'>아직 댓글이 없습니다.</p>
        <p className='text-gray-500 text-sm mt-2'>
          첫 번째 댓글을 작성해보세요!
        </p>
      </div>
    )
  }

  return (
    <div className='space-y-4'>
      {comments.map(comment => (
        <div
          key={comment.id}
          className='bg-black border border-slate-800 rounded-lg p-4'
        >
          <div className='flex justify-between items-start mb-2'>
            <div className='flex items-center gap-2'>
              <span className='font-semibold text-white'>{comment.author}</span>
              <span className='text-gray-400 text-sm'>
                {formatCommentDate(comment.createdAt)}
              </span>
            </div>

            <div className='flex gap-2'>
              {editingCommentId === comment.id ? (
                <>
                  <button
                    onClick={() => handleEditSave(comment.id)}
                    className='text-green-400 cursor-pointer hover:text-green-300 text-sm'
                  >
                    저장
                  </button>
                  <button
                    onClick={handleEditCancel}
                    className='text-gray-400 cursor-pointer hover:text-gray-300 text-sm'
                  >
                    취소
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleEditStart(comment)}
                    className='text-white-500 cursor-pointer text-sm'
                  >
                    수정
                  </button>
                  <button
                    onClick={() => handleDelete(comment.id)}
                    className='text-red-400 cursor-pointer hover:text-red-300 text-sm'
                  >
                    삭제
                  </button>
                </>
              )}
            </div>
          </div>

          {editingCommentId === comment.id ? (
            <textarea
              value={editContent}
              onChange={e => setEditContent(e.target.value)}
              className='w-full bg-black text-white p-2 rounded border border-gray-600 focus:border-white focus:outline-none'
              rows={3}
              placeholder='댓글을 수정하세요...'
            />
          ) : (
            <p className='text-gray-200 leading-relaxed'>{comment.content}</p>
          )}
        </div>
      ))}
    </div>
  )
}

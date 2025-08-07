'use client'

import { useState } from 'react'
import { CommentFormData } from '@/lib/types/comment'

interface CommentFormProps {
  onSubmit: (commentData: CommentFormData) => void
}

export default function CommentForm ({ onSubmit }: CommentFormProps) {
  const [content, setContent] = useState<string>('')
  const [author, setAuthor] = useState<string>('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!content.trim()) {
      alert('댓글 내용을 입력해주세요.')
      return
    }

    if (!author.trim()) {
      alert('작성자명을 입력해주세요.')
      return
    }

    const commentData: CommentFormData = {
      content: content.trim(),
      author: author.trim()
    }

    onSubmit(commentData)
    setContent('')
    setAuthor('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='bg-black border border-gray-500 rounded-lg p-6 mb-6'
    >
      <h3 className='text-xl font-semibold text-white mb-4'>댓글 작성</h3>
      <div className='space-y-4'>
        <div>
          <label
            htmlFor='author'
            className='block text-sm font-medium text-gray-300 mb-2'
          >
            작성자명
          </label>
          <input
            type='text'
            id='author'
            value={author}
            onChange={e => setAuthor(e.target.value)}
            className='w-full bg-black text-white p-3 rounded border border-gray-600 focus:border-white focus:outline-none'
            placeholder='작성자명을 입력하세요'
          />
        </div>
        <div>
          <label
            htmlFor='content'
            className='block text-sm font-medium text-gray-300 mb-2'
          >
            댓글 내용
          </label>
          <textarea
            id='content'
            value={content}
            onChange={e => setContent(e.target.value)}
            className='w-full bg-black text-white p-3 rounded border border-gray-600 focus:border-white focus:outline-none resize-none'
            rows={4}
            placeholder='댓글을 입력하세요...'
          />
        </div>
        <button
          type='submit'
          disabled={!content.trim() || !author.trim()}
          className='w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded transition-colors duration-200'
        >
          댓글 작성
        </button>
      </div>
    </form>
  )
}

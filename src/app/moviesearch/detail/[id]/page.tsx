// pages/moviesearch/detail/[id]/page.tsx - 영화 상세 정보 페이지
// 이 페이지는 특정 영화의 상세 정보를 표시하며, Next.js의 동적 라우팅을 사용합니다

'use client' // Next.js 클라이언트 컴포넌트: 브라우저에서 실행되어 사용자 상호작용과 상태 관리를 처리할 수 있는 컴포넌트

import { useEffect, useState, use } from 'react' // React Hooks: 컴포넌트 생명주기와 상태 관리를 위한 핵심 React 기능들
// use: React의 새로운 Hook으로 Promise를 unwrap하는 기능을 제공
import { getMovieDetails } from '@/lib/api/movieApi' // 영화 상세 정보 가져오기 API 함수
import Image from 'next/image' // Next.js Image 컴포넌트: 이미지 최적화, 지연 로딩, 반응형 이미지 등을 자동으로 처리
import Link from 'next/link' // Next.js Link 컴포넌트: 클라이언트 사이드 라우팅을 위한 최적화된 링크 컴포넌트
import CommentForm from '@/app/components/CommentForm'
import CommentList from '@/app/components/CommentList'
import { Comment, CommentFormData } from '@/lib/types/comment'
import {
  getComments,
  addComment
  // updateComment,
  // deleteComment
} from '@/lib/utils/commentUtils'

// 영화 상세 정보 인터페이스: 영화의 상세한 정보를 담는 TypeScript 타입 정의
interface MovieDetail {
  // TypeScript 인터페이스: 영화 상세 정보의 구조를 정의
  id: number // 영화 고유 ID: TMDB에서 제공하는 영화의 고유 식별자
  title: string // 영화 제목: 한국어로 번역된 영화 제목
  original_title: string // 원제: 원어로 된 원본 제목
  overview: string // 줄거리: 영화의 상세한 줄거리 설명
  poster_path: string // 포스터 이미지 경로: 영화 포스터 이미지의 URL 경로
  backdrop_path: string // 배경 이미지 경로: 영화 배경 이미지의 URL 경로
  release_date: string // 개봉일: ISO 8601 형식의 날짜 문자열
  vote_average: number // 평점: TMDB에서 계산된 영화의 평균 평점 (0-10 스케일)
  runtime: number // 상영시간: 영화의 상영 시간 (분 단위)
  genres: Array<{ id: number; name: string }> // 장르 배열: 영화가 속한 장르들의 정보
  status: string // 상태: 영화의 현재 상태 (예: Released, Post Production 등)
  budget: number // 제작비: 영화 제작에 사용된 예산 (달러 단위)
  revenue: number // 수익: 영화의 총 수익 (달러 단위)
}

export default function MovieDetailPage ({
  params
}: {
  params: Promise<{ id: string }>
}) {
  // 함수형 컴포넌트: Next.js 동적 라우팅을 위한 params 받음
  // React.use()를 사용하여 params Promise를 unwrap: Next.js 최신 버전에서 params가 Promise로 변경됨
  const { id } = use(params) // use Hook: Promise를 unwrap하여 실제 params 객체에 접근

  // React 상태 관리: 컴포넌트의 다양한 상태들을 useState Hook으로 관리
  const [movie, setMovie] = useState<MovieDetail | null>(null) // 영화 상세 정보 상태: 현재 표시할 영화의 상세 정보
  const [loading, setLoading] = useState(true) // 로딩 상태: API 호출 중인지 나타내는 boolean 값
  const [error, setError] = useState<string | null>(null) // 에러 상태: 에러 메시지를 저장하는 문자열 또는 null
  const [comments, setComments] = useState<Comment[]>([]) // 댓글 목록 상태

  // useEffect: 컴포넌트 마운트 시 영화 상세 정보 로드
  useEffect(() => {
    // useEffect Hook: 컴포넌트 생명주기와 연동되는 사이드 이펙트 처리
    const fetchMovieDetails = async () => {
      // 비동기 함수: 영화 상세 정보를 가져오는 함수
      try {
        // try-catch 블록: 에러 처리를 위한 JavaScript 문법
        setLoading(true) // 로딩 상태 시작: 사용자에게 로딩 중임을 알림
        const data = await getMovieDetails(id) // API 호출: 영화 ID를 사용하여 상세 정보 가져오기
        setMovie(data) // 영화 정보 상태 업데이트: 받은 데이터로 상태 설정
      } catch (err) {
        // 에러 처리: API 호출 실패 시 실행되는 블록
        setError('영화 정보를 불러오는데 실패했습니다.') // 에러 메시지 설정: 사용자 친화적인 에러 메시지
        console.error('영화 상세 정보 오류:', err) // 에러 로깅: 개발자 도구에서 에러 정보 확인
      } finally {
        // finally 블록: try-catch와 관계없이 항상 실행
        setLoading(false) // 로딩 상태 종료: 로딩 완료 후 상태 해제
      }
    }

    if (id) {
      // 조건부 실행: 영화 ID가 존재할 때만 API 호출
      fetchMovieDetails() // 함수 호출: 영화 상세 정보 가져오기 실행

      // 로컬 스토리지에서 댓글 로딩
      const movieComments = getComments(id)
      setComments(movieComments)
    }
  }, [id]) // 의존성 배열: id가 변경될 때마다 실행

  // 댓글 추가 핸들러
  const handleCommentSubmit = (commentData: CommentFormData) => {
    try {
      const newComment = addComment(id, commentData)
      setComments(prev => [...prev, newComment])
    } catch (error) {
      console.error('댓글 추가 오류:', error)
      alert('댓글 작성에 실패했습니다.')
    }
  }

  // 댓글 업데이트 핸들러
  const handleCommentUpdate = () => {
    const updatedComments = getComments(id)
    setComments(updatedComments)
  }

  // 댓글 삭제 핸들러
  const handleCommentDelete = () => {
    const updatedComments = getComments(id)
    setComments(updatedComments)
  }

  // 로딩 상태 UI: API 호출 중일 때 표시되는 로딩 화면
  if (loading) {
    // 조건부 렌더링: 로딩 중일 때 로딩 UI 표시
    return (
      // JSX 반환: 로딩 화면 UI
      <div className='font-sans flex flex-col min-h-screen bg-black text-white'>
        {' '}
        {/* 로딩 페이지 컨테이너: 
        font-sans: 시스템 폰트 사용
        flex flex-col: Flexbox 레이아웃, 세로 방향 정렬
        min-h-screen: 최소 높이를 화면 전체로 설정
        bg-black text-white: 검은 배경, 흰색 텍스트 */}
        <main className='flex items-center justify-center flex-1'>
          {' '}
          {/* 메인 콘텐츠 영역: 
          flex items-center justify-center: Flexbox로 가로세로 중앙 정렬
          flex-1: 남은 공간을 모두 차지 */}
          <div className='text-center'>
            {' '}
            {/* 로딩 메시지 컨테이너: 
            text-center: 텍스트 중앙 정렬 */}
            <div className='text-2xl mb-4'>로딩 중...</div>{' '}
            {/* 로딩 메시지: 
              text-2xl: 큰 폰트 크기 (24px)
              mb-4: 아래쪽 마진 16px */}
          </div>
        </main>
      </div>
    )
  }

  // 에러 상태 UI: 에러가 발생했거나 영화를 찾을 수 없을 때 표시되는 에러 화면
  if (error || !movie) {
    // 조건부 렌더링: 에러가 있거나 영화 정보가 없을 때 에러 UI 표시
    return (
      // JSX 반환: 에러 화면 UI
      <div className='font-sans flex flex-col min-h-screen bg-black text-white'>
        {' '}
        {/* 에러 페이지 컨테이너 */}
        <main className='flex items-center justify-center flex-1'>
          {' '}
          {/* 메인 콘텐츠 영역 */}
          <div className='text-center'>
            {' '}
            {/* 에러 메시지 컨테이너 */}
            <div className='text-2xl mb-4'>
              {error || '영화를 찾을 수 없습니다.'}
            </div>{' '}
            {/* 에러 메시지: 
              error가 있으면 에러 메시지 표시, 없으면 기본 메시지 표시 */}
            <Link
              href='/moviesearch'
              className='text-red-500 hover:text-red-400'
            >
              {' '}
              {/* 뒤로가기 링크: 
              href='/moviesearch': 영화 검색 페이지로 이동
              text-red-500 hover:text-red-400: 빨간색 텍스트, 호버 시 더 연한 빨간색 */}
              영화 검색으로 돌아가기 {/* 링크 텍스트 */}
            </Link>
          </div>
        </main>
      </div>
    )
  }

  // 메인 영화 상세 정보 UI: 정상적으로 영화 정보를 가져왔을 때 표시되는 메인 화면
  return (
    // JSX 반환: 영화 상세 정보 화면 UI
    <div className='font-sans flex flex-col min-h-screen bg-black text-white'>
      {' '}
      {/* 페이지 컨테이너 */}
      <main className='flex flex-col flex-1'>
        {' '}
        {/* 메인 콘텐츠 영역: 
        flex flex-col: 세로 방향 Flexbox 레이아웃
        flex-1: 남은 공간을 모두 차지 */}
        {/* 배경 이미지 */}
        {movie.backdrop_path && ( // 조건부 렌더링: 배경 이미지가 있을 때만 표시
          <div className='relative h-96'>
            {' '}
            {/* 배경 이미지 컨테이너: 
            relative: 상대 위치 설정
            h-96: 높이 384px */}
            <Image // Next.js Image 컴포넌트: 최적화된 배경 이미지 렌더링
              src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} // 이미지 소스: TMDB에서 원본 크기 배경 이미지 로드
              alt={movie.title} // 대체 텍스트: 접근성을 위한 이미지 설명
              fill // fill 속성: 부모 컨테이너를 가득 채우도록 설정
              className='object-cover'
              priority // 우선순위: 중요한 이미지이므로 우선 로드
            />
            <div className='absolute inset-0 bg-black/50'></div>{' '}
            {/* 오버레이: 
              absolute inset-0: 절대 위치로 전체 영역 차지
              bg-black/50: 50% 투명도의 검은색 오버레이. 텍스트 가독성을 위해 */}
          </div>
        )}
        {/* 영화 정보 */}
        <div className='relative z-10 px-8 py-8'>
          {' '}
          {/* 영화 정보 컨테이너: 
          relative z-10: 상대 위치, z-index로 배경 이미지 위에 배치
          px-8 py-8: 좌우 패딩 32px, 위아래 패딩 32px */}
          <div className='max-w-6xl mx-auto'>
            {' '}
            {/* 콘텐츠 제한 컨테이너: 
            max-w-6xl: 최대 너비 제한 (1152px)
            mx-auto: 좌우 마진 자동으로 중앙 정렬 */}
            <Link
              href='/moviesearch'
              className='text-red-500 hover:text-red-400 mb-6 inline-block'
            >
              {' '}
              {/* 뒤로가기 링크 */}← 영화 검색으로 돌아가기 {/* 링크 텍스트 */}
            </Link>
            <div className='flex flex-col md:flex-row gap-8'>
              {' '}
              {/* 영화 정보 레이아웃: 
              flex flex-col md:flex-row: 모바일에서는 세로, 데스크톱에서는 가로 배치
              gap-8: 요소 사이 간격 32px */}
              {/* 포스터 */}
              <div className='flex-shrink-0'>
                {' '}
                {/* 포스터 컨테이너: 
                flex-shrink-0: Flexbox에서 크기가 줄어들지 않도록 설정 */}
                {movie.poster_path ? ( // 조건부 렌더링: 포스터가 있는 경우와 없는 경우 구분
                  <Image // Next.js Image 컴포넌트: 최적화된 포스터 이미지 렌더링
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} // 이미지 소스: TMDB에서 포스터 이미지 로드
                    alt={movie.title} // 대체 텍스트: 접근성을 위한 이미지 설명
                    width={300} // 이미지 너비: 300px
                    height={450} // 이미지 높이: 450px
                    className='rounded-lg'
                  />
                ) : (
                  // 포스터가 없는 경우의 대체 UI
                  <div className='w-[300px] h-[450px] bg-gray-700 rounded-lg flex items-center justify-center'>
                    {' '}
                    {/* 대체 컨테이너: 
                    w-[300px] h-[450px]: 너비 300px, 높이 450px
                    bg-gray-700: 회색 배경
                    rounded-lg: 둥근 모서리
                    flex items-center justify-center: Flexbox로 중앙 정렬 */}
                    포스터 없음 {/* 대체 텍스트 */}
                  </div>
                )}
              </div>
              {/* 영화 정보 */}
              <div className='flex-1'>
                {' '}
                {/* 영화 정보 컨테이너: 
                flex-1: 남은 공간을 모두 차지 */}
                <h1 className='text-4xl md:text-6xl font-bold mb-4'>
                  {movie.title}
                </h1>{' '}
                {/* 영화 제목: 
                  text-4xl md:text-6xl: 반응형 텍스트 크기 (모바일 36px, 데스크톱 60px)
                  font-bold: 굵은 폰트
                  mb-4: 아래쪽 마진 16px */}
                {movie.original_title !== movie.title && ( // 조건부 렌더링: 원제가 제목과 다를 때만 표시
                  <p className='text-xl text-gray-400 mb-4'>
                    {movie.original_title}
                  </p> // 원제:
                  // text-xl: 큰 폰트 크기 (20px)
                  // text-gray-400: 회색 텍스트
                  // mb-4: 아래쪽 마진 16px
                )}
                <div className='flex flex-wrap gap-4 mb-6'>
                  {' '}
                  {/* 장르 태그 컨테이너: 
                  flex flex-wrap: Flexbox로 줄바꿈 가능한 레이아웃
                  gap-4: 요소 사이 간격 16px
                  mb-6: 아래쪽 마진 24px */}
                  {movie.genres.map(
                    (
                      genre // 배열 매핑: 장르 배열의 각 장르를 태그로 변환
                    ) => (
                      <span
                        key={genre.id}
                        className='bg-red-600 px-3 py-1 rounded-full text-sm'
                      >
                        {' '}
                        {/* 장르 태그: 
                      key: React의 리스트 렌더링에서 각 요소를 구분하는 고유 키
                      bg-red-600: 빨간색 배경
                      px-3 py-1: 좌우 패딩 12px, 위아래 패딩 4px
                      rounded-full: 완전히 둥근 모서리
                      text-sm: 작은 폰트 크기 (14px) */}
                        {genre.name} {/* 장르명 표시 */}
                      </span>
                    )
                  )}
                </div>
                <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 text-sm'>
                  {' '}
                  {/* 영화 정보 그리드: 
                  grid grid-cols-2 md:grid-cols-4: 모바일에서는 2열, 데스크톱에서는 4열 그리드
                  gap-4: 그리드 아이템 사이 간격 16px
                  mb-6: 아래쪽 마진 24px
                  text-sm: 작은 폰트 크기 (14px) */}
                  <div>
                    {' '}
                    {/* 개봉일 정보 */}
                    <span className='text-gray-400'>개봉일:</span>{' '}
                    {/* 라벨: 회색 텍스트 */}
                    <p>
                      {new Date(movie.release_date).toLocaleDateString('ko-KR')}
                    </p>{' '}
                    {/* 개봉일: 한국어 형식으로 날짜 표시 */}
                  </div>
                  <div>
                    {' '}
                    {/* 평점 정보 */}
                    <span className='text-gray-400'>평점:</span> {/* 라벨 */}
                    <p>{movie.vote_average.toFixed(1)}/10</p>{' '}
                    {/* 평점: 소수점 첫째 자리까지 표시 */}
                  </div>
                  <div>
                    {' '}
                    {/* 상영시간 정보 */}
                    <span className='text-gray-400'>상영시간:</span>{' '}
                    {/* 라벨 */}
                    <p>{movie.runtime}분</p> {/* 상영시간: 분 단위로 표시 */}
                  </div>
                  <div>
                    {' '}
                    {/* 상태 정보 */}
                    <span className='text-gray-400'>상태:</span> {/* 라벨 */}
                    <p>{movie.status}</p> {/* 상태: 영화의 현재 상태 표시 */}
                  </div>
                </div>
                <div className='mb-6'>
                  {' '}
                  {/* 줄거리 섹션: 
                  mb-6: 아래쪽 마진 24px */}
                  <h3 className='text-xl font-semibold mb-2'>줄거리</h3>{' '}
                  {/* 줄거리 제목: 
                    text-xl: 큰 폰트 크기 (20px)
                    font-semibold: 굵은 폰트
                    mb-2: 아래쪽 마진 8px */}
                  <p className='text-gray-300 leading-relaxed'>
                    {movie.overview}
                  </p>{' '}
                  {/* 줄거리 텍스트: 
                    text-gray-300: 연한 회색 텍스트
                    leading-relaxed: 여유로운 줄 간격 */}
                </div>
                {movie.budget > 0 && ( // 조건부 렌더링: 제작비가 0보다 클 때만 표시
                  <div className='grid grid-cols-2 gap-4 text-sm'>
                    {' '}
                    {/* 제작비/수익 정보 그리드: 
                    grid grid-cols-2: 2열 그리드
                    gap-4: 그리드 아이템 사이 간격 16px
                    text-sm: 작은 폰트 크기 (14px) */}
                    <div>
                      {' '}
                      {/* 제작비 정보 */}
                      <span className='text-gray-400'>제작비:</span>{' '}
                      {/* 라벨 */}
                      <p>${movie.budget.toLocaleString()}</p>{' '}
                      {/* 제작비: 천 단위 구분자와 함께 표시 */}
                    </div>
                    <div>
                      {' '}
                      {/* 수익 정보 */}
                      <span className='text-gray-400'>수익:</span> {/* 라벨 */}
                      <p>${movie.revenue.toLocaleString()}</p>{' '}
                      {/* 수익: 천 단위 구분자와 함께 표시 */}
                    </div>
                  </div>
                )}
              </div>
            </div>
            {/* 댓글 섹션 */}
            <div className='border-t border-gray-700 pt-8 mt-8'>
              <h2 className='text-2xl font-bold mb-6'>댓글</h2>

              {/* 댓글 목록 */}
              <CommentList
                comments={comments}
                onCommentUpdate={handleCommentUpdate}
                onCommentDelete={handleCommentDelete}
              />

              {/* 댓글 작성 폼 - 간격 추가 */}
              <div className='mt-8'>
                <CommentForm onSubmit={handleCommentSubmit} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

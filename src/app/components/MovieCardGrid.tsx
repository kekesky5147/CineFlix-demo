// components/MovieCardGrid.tsx - 영화 카드들을 그리드 형태로 표시하는 컴포넌트
// 이 컴포넌트는 영화 목록을 카드 형태로 표시하고, 페이지네이션 기능을 제공합니다

import Image from 'next/image' // Next.js Image 컴포넌트: 이미지 최적화, 지연 로딩, 반응형 이미지 등을 자동으로 처리하는 최적화된 이미지 컴포넌트
import Link from 'next/link' // Next.js Link 컴포넌트: 클라이언트 사이드 라우팅을 위한 최적화된 링크 컴포넌트. 페이지 새로고침 없이 페이지 이동 가능
import { Movie } from '@/lib/types/movie' // TypeScript 타입 import: 영화 데이터의 구조를 정의하는 인터페이스. 타입 안전성을 보장

type Props = {
  // TypeScript 타입 정의: 컴포넌트가 받을 props의 타입을 정의하여 타입 안전성 확보
  movies: Movie[] // 영화 배열: Movie 타입의 배열로 영화 데이터를 받음. 그리드에 표시할 영화들의 목록
  onLoadMore: () => void // 더 보기 함수: 페이지네이션을 위한 콜백 함수. 추가 영화를 로드하는 함수
  hasMore: boolean // 더 로드할 데이터 존재 여부: 페이지네이션 상태를 나타내는 boolean 값. true면 더 많은 영화가 있음
  isLoading: boolean // 로딩 상태: 현재 데이터를 로드 중인지 나타내는 boolean 값. 로딩 중일 때 버튼 비활성화
}

export default function MovieCardGrid ({
  // 함수형 컴포넌트: props 구조 분해 할당으로 필요한 props들을 받음
  movies, // 영화 배열: 그리드에 표시할 영화들의 목록
  onLoadMore, // 더 보기 함수: 추가 영화를 로드하는 콜백 함수
  hasMore, // 더 로드할 데이터 존재 여부: 페이지네이션 상태
  isLoading // 로딩 상태: 현재 로딩 중인지 여부
}: Props) {
  // TypeScript 타입 지정: Props 타입을 명시하여 타입 안전성 확보
  return (
    // JSX 반환: React 컴포넌트의 UI 구조
    <div className='w-full'>
      {' '}
      {/* 메인 컨테이너: 
      w-full: 전체 너비 사용. 부모 요소의 전체 너비를 차지 */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-6'>
        {' '}
        {/* 그리드 컨테이너: 
        grid: CSS Grid 레이아웃 사용. 2차원 레이아웃을 쉽게 구성할 수 있는 CSS 레이아웃 시스템
        grid-cols-2: 기본적으로 2열 그리드 (모바일)
        sm:grid-cols-3: 작은 화면(640px 이상)에서는 3열 그리드
        md:grid-cols-4: 중간 화면(768px 이상)에서는 4열 그리드
        gap-4: 그리드 아이템 사이의 간격 16px
        mt-6: 상단 마진 24px */}
        {movies.map(
          (
            movie // 배열 매핑: movies 배열의 각 영화를 카드로 변환
          ) => (
            <Link key={movie.id} href={`/moviesearch/detail/${movie.id}`}>
              {' '}
              {/* Next.js Link 컴포넌트: 영화 상세 페이지로 이동하는 링크
            key: React의 리스트 렌더링에서 각 요소를 구분하는 고유 키. React의 가상 DOM 최적화를 위해 필요
            href: 동적 라우팅을 사용하여 영화 ID를 URL에 포함. 템플릿 리터럴로 동적 URL 생성 */}
              <div className='bg-zinc-800 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform'>
                {' '}
                {movie.poster_path ? (
                  <div className='w-full h-[400px] relative'>
                    <Image
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      alt={movie.title}
                      fill
                      className='object-cover'
                      priority={false}
                    />
                  </div>
                ) : (
                  <div className='w-full h-[400px] bg-gray-700 flex items-center justify-center text-sm text-gray-400'>
                    포스터 없음
                  </div>
                )}
                <div className='p-2 bg-black '>
                  {' '}
                  {/* 영화 정보 컨테이너: 
                p-2: 패딩 8px. 영화 제목과 개봉일을 감싸는 컨테이너 */}
                  <p className='text-base flex items-center justify-center font-semibold truncate'>
                    {' '}
                    {/* 영화 제목: 
                  text-base: 기본 폰트 크기 (16px)
                  font-semibold: 굵은 폰트. 제목을 강조하기 위한 스타일
                  truncate: 텍스트가 넘치면 말줄임표(...)로 표시. 긴 제목을 깔끔하게 처리 */}
                    {movie.title}{' '}
                    {/* 영화 제목 표시: Movie 객체의 title 속성을 렌더링 */}
                  </p>
                </div>
              </div>
            </Link>
          )
        )}
      </div>
      {/* 더 보기 버튼 */}
      {hasMore && ( // 조건부 렌더링: 더 로드할 데이터가 있을 때만 버튼 표시
        <div className='flex justify-center mt-8 mb-4'>
          {' '}
          {/* 버튼 컨테이너: 
          flex justify-center: Flexbox로 중앙 정렬. 버튼을 화면 중앙에 배치
          mt-8 mb-4: 상단 마진 32px, 하단 마진 16px. 그리드와의 간격 확보 */}
          <button // HTML button 요소: 클릭 가능한 버튼 UI
            onClick={onLoadMore} // 클릭 이벤트 핸들러: 버튼 클릭 시 추가 영화를 로드하는 함수 호출
            disabled={isLoading} // 비활성화 조건: 로딩 중일 때 버튼 비활성화. 중복 클릭 방지
            className='bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center gap-2'
            // bg-red-600: 빨간색 배경 (기본 상태)
            // hover:bg-red-700: 호버 시 더 진한 빨간색
            // disabled:bg-gray-600: 비활성화 시 회색 배경
            // text-white: 흰색 텍스트
            // px-6 py-3: 좌우 패딩 24px, 위아래 패딩 12px
            // rounded-lg: 둥근 모서리
            // font-semibold: 굵은 폰트
            // transition-colors duration-200: 색상 변화에 대한 0.2초 애니메이션
            // flex items-center gap-2: Flexbox로 세로 중앙 정렬, 요소 사이 간격 8px
          >
            {isLoading ? ( // 조건부 렌더링: 로딩 중일 때와 아닐 때 다른 UI 표시
              <>
                <div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin'></div>{' '}
                {/* 로딩 스피너: 
                  w-4 h-4: 크기 16px × 16px
                  border-2 border-white: 2px 흰색 테두리
                  border-t-transparent: 상단 테두리만 투명하게 설정하여 회전 효과 생성
                  rounded-full: 원형 모양
                  animate-spin: Tailwind CSS 애니메이션으로 회전 효과 */}
                로딩 중...{' '}
                {/* 로딩 텍스트: 사용자에게 로딩 중임을 알리는 메시지 */}
              </>
            ) : (
              '더 보기' // 기본 버튼 텍스트: 로딩 중이 아닐 때 표시되는 텍스트
            )}
          </button>
        </div>
      )}
    </div>
  )
}

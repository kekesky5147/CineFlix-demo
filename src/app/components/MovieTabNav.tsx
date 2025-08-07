// components/MovieTabNav.tsx - 영화 카테고리 탭 네비게이션 컴포넌트
// 이 컴포넌트는 영화 카테고리를 탭 형태로 표시하고, 사용자가 카테고리를 선택할 수 있게 합니다

'use client' // Next.js 클라이언트 컴포넌트: 브라우저에서 실행되어 사용자 상호작용을 처리할 수 있는 컴포넌트

// import { useState } from 'react' // React Hook: 컴포넌트 내부에서 상태를 관리하는 핵심 React 기능 (이 컴포넌트에서는 직접 사용하지 않지만 import)

// 영화 카테고리 목록 정의: 탭으로 표시될 영화 카테고리들의 배열
const categories = ['인기영화', '평점높은영화', '현재 상영중', '개봉예정 영화'] // 카테고리 배열:
// 인기영화: TMDB API의 popular 엔드포인트에 해당하는 카테고리
// 평점높은영화: TMDB API의 top_rated 엔드포인트에 해당하는 카테고리
// 현재 상영중: TMDB API의 now_playing 엔드포인트에 해당하는 카테고리
// 개봉예정 영화: TMDB API의 upcoming 엔드포인트에 해당하는 카테고리

type Props = {
  // TypeScript 타입 정의: 컴포넌트가 받을 props의 타입을 정의하여 타입 안전성 확보
  selected: string // 선택된 카테고리: 현재 활성화된 탭의 카테고리명. 부모 컴포넌트에서 관리되는 상태
  onSelect: (category: string) => void // 카테고리 선택 콜백: 탭 클릭 시 부모 컴포넌트에 선택된 카테고리를 전달하는 함수
}

export default function MovieTabNav ({ selected, onSelect }: Props) {
  // 함수형 컴포넌트: props 구조 분해 할당으로 필요한 props들을 받음
  return (
    // JSX 반환: React 컴포넌트의 UI 구조
    <div className='flex gap-10 border-b border-gray-600 px-4 py-2'>
      {' '}
      {/* 탭 네비게이션 컨테이너: 
      flex: Flexbox 레이아웃 사용. 탭들을 가로로 배치
      gap-10: 탭 사이의 간격 40px. 탭들 사이에 충분한 간격 확보
      border-b border-gray-600: 하단 테두리 (회색). 탭 네비게이션의 구분선 역할
      px-4 py-2: 좌우 패딩 16px, 위아래 패딩 8px. 컨테이너 내부 여백 */}
      {categories.map(
        (
          cat // 배열 매핑: categories 배열의 각 카테고리를 탭 버튼으로 변환
        ) => (
          <button // HTML button 요소: 클릭 가능한 탭 버튼 UI
            key={cat} // React key: 각 탭을 구분하는 고유 키. React의 가상 DOM 최적화를 위해 필요
            onClick={() => onSelect(cat)} // 클릭 이벤트 핸들러: 탭 클릭 시 부모 컴포넌트에 선택된 카테고리를 전달
            // 화살표 함수를 사용하여 즉시 실행되는 이벤트 핸들러 정의
            className={`text-sm font-semibold px-2 py-1 border-b-1 transition-colors duration-200 ${
              selected === cat // 조건부 스타일링: 선택된 탭과 선택되지 않은 탭의 스타일을 다르게 적용
                ? 'text-red-500 border-red-500' // 선택된 탭 스타일: 빨간색 텍스트와 빨간색 하단 테두리
                : 'text-gray-400 border-transparent hover:text-white cursor-pointer' // 선택되지 않은 탭 스타일: 회색 텍스트, 투명 테두리, 호버 시 흰색
            }`} // 템플릿 리터럴과 삼항 연산자를 사용한 동적 클래스명 적용
          >
            {cat} {/* 카테고리명 표시: 각 탭에 해당하는 카테고리명을 렌더링 */}
          </button>
        )
      )}
    </div>
  )
}

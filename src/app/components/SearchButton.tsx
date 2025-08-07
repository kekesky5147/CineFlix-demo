// components/SearchButton.tsx - 검색 버튼 컴포넌트
// 이 컴포넌트는 검색 기능을 위한 클릭 가능한 버튼 UI를 제공합니다

export default function SearchButton () {
  // 함수형 컴포넌트: 화살표 함수 문법을 사용한 React 컴포넌트 정의
  return (
    // JSX 반환: React 컴포넌트의 UI 구조
    <button className='bg-red-700 text-white p-4 rounded-md'>
      {' '}
      {/* HTML button 요소: 클릭 가능한 검색 버튼 UI
      className: Tailwind CSS 클래스들을 적용하여 버튼 스타일링
      bg-red-700: 진한 빨간색 배경. 넷플릭스 스타일의 브랜드 색상
      text-white: 흰색 텍스트. 빨간 배경에 대비되는 색상
      p-4: 패딩 16px. 버튼 내부의 여백
      rounded-md: 중간 크기의 둥근 모서리 (6px 반지름). 버튼의 모서리를 부드럽게 */}
      Search {/* 버튼 텍스트: 검색 기능임을 나타내는 버튼 라벨 */}
    </button>
  )
}

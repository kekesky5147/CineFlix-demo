// components/Moviebutton.tsx - 영화 검색 버튼 컴포넌트
// 이 컴포넌트는 영화 검색 기능을 위한 클릭 가능한 버튼 UI를 제공합니다

interface MoviebuttonProps {
  // TypeScript 인터페이스: 컴포넌트가 받을 props의 타입을 정의하여 타입 안전성 확보
  onClick?: () => void // 클릭 이벤트 핸들러: 버튼 클릭 시 실행될 함수. 선택적 속성(optional)으로 정의
  // ?: 선택적 속성 표시. onClick이 전달되지 않아도 컴포넌트가 정상 작동
  // () => void: 매개변수 없이 아무것도 반환하지 않는 함수 타입
}

export default function Moviebutton ({ onClick }: MoviebuttonProps) {
  // 함수형 컴포넌트: props 구조 분해 할당으로 onClick 함수를 받음
  return (
    // JSX 반환: React 컴포넌트의 UI 구조
    <div // HTML div 요소: 클릭 가능한 버튼 역할을 하는 컨테이너 요소
      className='bg-red-600 hover:bg-red-700 cursor-pointer text-white font-semibold py-1 px-2 rounded-sm text-sm transition-all duration-300 shadow-lg hover:shadow-xl'
      // bg-red-600: 빨간색 배경 (기본 상태). 넷플릭스 스타일의 브랜드 색상
      // hover:bg-red-700: 호버 시 더 진한 빨간색. 마우스 오버 시 색상 변화
      // cursor-pointer: 마우스 오버 시 포인터 커서 표시. 클릭 가능함을 사용자에게 알림
      // text-white: 흰색 텍스트. 빨간 배경에 대비되는 색상
      // font-semibold: 굵은 폰트. 버튼 텍스트를 강조하기 위한 스타일
      // py-1 px-2: 위아래 패딩 4px, 좌우 패딩 8px. 버튼 내부 여백
      // rounded-sm: 작은 둥근 모서리 (2px 반지름). 버튼의 모서리를 부드럽게
      // text-sm: 작은 폰트 크기 (14px). 버튼 텍스트의 크기
      // transition-all duration-300: 모든 속성 변화에 대한 0.3초 애니메이션. 부드러운 전환 효과
      // shadow-lg: 큰 그림자 효과. 버튼에 입체감 부여
      // hover:shadow-xl: 호버 시 더 큰 그림자. 마우스 오버 시 입체감 증가
      onClick={onClick} // 클릭 이벤트 핸들러: 버튼 클릭 시 실행될 함수. props로 받은 onClick 함수 연결
    >
      Movie Search {/* 버튼 텍스트: 영화 검색 기능임을 나타내는 버튼 라벨 */}
    </div>
  )
}

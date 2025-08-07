'use client' // Next.js 클라이언트 컴포넌트 지시어: 브라우저에서 실행되는 컴포넌트임을 명시. useRouter 훅을 사용하기 위해 필요
import { useRouter } from 'next/navigation' // Next.js App Router의 라우팅 훅: 프로그래밍 방식으로 페이지 이동을 처리하는 React Hook
import Moviebutton from "./Moviebutton"; // 영화 검색 버튼 컴포넌트: 재사용 가능한 UI 컴포넌트로 분리하여 모듈화
import Bookbutton from "./Bookbutton"; // 책 검색 버튼 컴포넌트: 컴포넌트 기반 아키텍처의 핵심 개념

export default function NavBar() { // 네비게이션 바 컴포넌트: 모든 페이지에서 공통으로 사용되는 상단 메뉴
  const router = useRouter() // useRouter 훅 사용: Next.js의 라우팅 기능을 제공하는 객체. 페이지 이동, 현재 경로 확인 등 가능

  const handleMovieClick = () => { // 영화 버튼 클릭 핸들러: 화살표 함수로 정의된 이벤트 핸들러
    router.push('/moviesearch') // 프로그래밍 방식 페이지 이동: Next.js App Router의 라우팅 메서드. 클릭 시 영화 검색 페이지로 이동
  }

  const handleBookClick = () => { // 책 버튼 클릭 핸들러: 이벤트 핸들러 함수
    router.push('/booksearch') // 책 검색 페이지로 이동: Next.js의 파일 기반 라우팅 시스템 활용
  }

  return ( // JSX 반환: React 컴포넌트의 UI 구조 정의
    <div className='fixed top-0 left-0 right-0 z-50 flex justify-between items-center border-b border-gray-800 w-full py-4  bg-black/50 backdrop-blur-sm'> {/* 네비게이션 바 컨테이너: 
      fixed: 고정 위치로 스크롤해도 항상 상단에 표시
      top-0 left-0 right-0: 화면 상단 전체 너비 차지
      z-50: 높은 z-index로 다른 요소들 위에 표시
      flex justify-between items-center: Flexbox로 좌우 정렬과 세로 중앙 정렬
      border-b border-gray-800: 하단 테두리 (회색)
      bg-black/50 backdrop-blur-sm: 반투명 검은 배경에 블러 효과 */}
      <div className="text-white font-semibold text-lg ml-5 cursor-pointer" onClick={() => router.push('/')}>CineFlix</div> {/* 브랜드 로고: 
        text-white font-semibold text-lg: 흰색 굵은 글씨, 큰 폰트 크기
        ml-5: 왼쪽 마진 20px
        cursor-pointer: 마우스 오버 시 포인터 커서
        onClick: 클릭 시 홈페이지로 이동하는 인라인 이벤트 핸들러 */}
      <div className="flex gap-2 mr-5"> {/* 버튼 컨테이너: 
        flex: Flexbox 레이아웃
        gap-2: 버튼 사이 간격 8px
        mr-5: 오른쪽 마진 20px */}
        <Moviebutton onClick={handleMovieClick} /> {/* 영화 검색 버튼: props로 클릭 핸들러 전달 */}
        <Bookbutton onClick={handleBookClick} /> {/* 책 검색 버튼: 컴포넌트 간 데이터 전달의 예시 */}
      </div>
    </div>
  )
}

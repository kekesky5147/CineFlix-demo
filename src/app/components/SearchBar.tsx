'use client' // Next.js 클라이언트 컴포넌트: 브라우저에서 실행되어 사용자 상호작용을 처리할 수 있는 컴포넌트
import { useState } from 'react' // React Hook: 컴포넌트 내부에서 상태를 관리하는 핵심 React 기능
import { searchMovies } from '@/lib/api/movieApi' // 커스텀 API 함수: 외부 TMDB API와 통신하는 비동기 함수
import { Movie } from '@/lib/types/movie' // TypeScript 타입 정의: 영화 데이터의 구조를 정의하는 인터페이스

interface SearchBarProps { // TypeScript 인터페이스: 컴포넌트가 받을 props의 타입을 정의. 타입 안전성과 개발 경험 향상
  onSearchResults: (results: Movie[]) => void // 콜백 함수: 검색 결과를 부모 컴포넌트로 전달하는 함수 타입
  onSearchStart: () => void // 검색 시작 콜백: 로딩 상태 관리를 위한 함수
  onSearchEnd: () => void // 검색 종료 콜백: 로딩 상태 해제를 위한 함수
}

export default function Searchbar({ onSearchResults, onSearchStart, onSearchEnd }: SearchBarProps) { // 함수형 컴포넌트: props 구조 분해 할당으로 받은 props를 직접 사용
  const [searchQuery, setSearchQuery] = useState('') // 검색어 상태: useState Hook으로 검색어를 관리. 초기값은 빈 문자열
  const [isSearching, setIsSearching] = useState(false) // 검색 중 상태: 로딩 상태를 관리하는 boolean 값

  const handleSearch = async () => { // 검색 핸들러: async/await 패턴을 사용한 비동기 함수. API 호출은 시간이 걸리므로 비동기 처리 필요
    if (!searchQuery.trim()) return // 검색어 유효성 검사: 빈 문자열이나 공백만 있는 경우 검색하지 않음. trim()으로 앞뒤 공백 제거

    try { // try-catch 블록: JavaScript의 에러 처리 문법. API 호출 중 발생할 수 있는 오류를 안전하게 처리
      setIsSearching(true) // 로딩 상태 시작: 사용자에게 검색이 진행 중임을 알림
      onSearchStart() // 부모 컴포넌트에 검색 시작 알림: 컴포넌트 간 통신의 예시
      
      const results = await searchMovies(searchQuery) // API 호출: await로 Promise가 완료될 때까지 기다림. 비동기 프로그래밍의 핵심
      onSearchResults(results) // 검색 결과 전달: 부모 컴포넌트로 결과를 전달하여 UI 업데이트
    } catch (error) { // 에러 처리: API 호출 실패 시 실행되는 블록
      console.error('검색 오류:', error) // 에러 로깅: 개발자 도구에서 에러 정보 확인 가능
      onSearchResults([]) // 빈 결과 전달: 에러 발생 시 빈 배열을 전달하여 UI 상태 초기화
    } finally { // finally 블록: try-catch와 관계없이 항상 실행되는 블록
      setIsSearching(false) // 로딩 상태 종료: 검색 완료 후 로딩 상태 해제
      onSearchEnd() // 부모 컴포넌트에 검색 종료 알림: 상태 동기화
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => { // 키보드 이벤트 핸들러: TypeScript로 이벤트 타입을 명시하여 타입 안전성 확보
    if (e.key === 'Enter') { // Enter 키 감지: 사용자가 Enter 키를 눌렀을 때 검색 실행
      handleSearch() // 검색 함수 호출: 키보드 이벤트로도 검색 가능하도록 UX 향상
    }
  }

  return ( // JSX 반환: React 컴포넌트의 UI 구조
    <div className='flex items-center gap-2 w-full max-w-md'> {/* 검색바 컨테이너: 
      flex items-center: Flexbox로 세로 중앙 정렬
      gap-2: 요소 사이 간격 8px
      w-full max-w-md: 전체 너비 사용하되 최대 너비 제한 (448px) */}
      <input // HTML input 요소: 사용자 입력을 받는 기본 HTML 요소
        type="text" // 텍스트 입력 타입: 일반 텍스트 입력 필드
        placeholder="영화 제목 검색..." // 플레이스홀더: 사용자에게 입력할 내용을 안내하는 힌트 텍스트
        value={searchQuery} // 제어 컴포넌트: React 상태와 input 값을 동기화. 사용자 입력이 상태를 업데이트하고, 상태가 input 값을 제어
        onChange={(e) => setSearchQuery(e.target.value)} // onChange 이벤트: 사용자가 타이핑할 때마다 실행되는 이벤트 핸들러. e.target.value로 입력값 추출
        onKeyPress={handleKeyPress} // onKeyPress 이벤트: 키보드 입력 감지. Enter 키로 검색 실행 가능
        className="flex-1 p-4 rounded-lg bg-gray-900/80 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-transparent transition-all duration-200" 
        // flex-1: 남은 공간을 모두 차지
        // p-4: 패딩 16px
        // rounded-lg: 둥근 모서리
        // bg-gray-900/80: 반투명 어두운 배경
        // border border-gray-700: 회색 테두리
        // text-white: 흰색 텍스트
        // placeholder-gray-400: 플레이스홀더 색상
        // focus:outline-none focus:ring-1 focus:ring-red-500: 포커스 시 빨간색 링 효과
        // transition-all duration-300: 부드러운 애니메이션 효과
        // backdrop-blur-sm: 배경 블러 효과
      />
      <button // HTML button 요소: 클릭 가능한 버튼 UI
        onClick={handleSearch} // 클릭 이벤트 핸들러: 버튼 클릭 시 검색 실행
        disabled={isSearching || !searchQuery.trim()} // 비활성화 조건: 검색 중이거나 검색어가 없을 때 버튼 비활성화
        className='bg-red-500 text-white px-6 py-5 rounded-lg hover:bg-red-600'
        // bg-red-500: 빨간색 배경
        // text-white: 흰색 텍스트
        // px-6 py-5: 좌우 패딩 24px, 위아래 패딩 20px
        // rounded-lg: 둥근 모서리
        // hover:bg-red-600: 마우스 오버 시 더 진한 빨간색
      >
        {isSearching ? ( // 조건부 렌더링: 삼항 연산자를 사용한 조건부 UI 표시
          <div className="flex items-center gap-2"> {/* 로딩 상태 UI: 
            flex items-center: Flexbox로 세로 중앙 정렬
            gap-2: 요소 사이 간격 8px */}
            <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"> {/* 로딩 스피너 SVG: 
              animate-spin: Tailwind CSS 애니메이션으로 회전 효과
              w-5 h-5: 크기 20px × 20px
              fill="none": 내부 채우기 없음
              viewBox="0 0 24 24": SVG 좌표계 정의 */}
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle> {/* 스피너 배경 원: 
                opacity-25: 25% 투명도
                cx, cy: 원의 중심 좌표
                r: 반지름
                stroke="currentColor": 현재 텍스트 색상으로 테두리
                strokeWidth="4": 테두리 두께 */}
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path> {/* 스피너 회전 부분: 
                opacity-75: 75% 투명도
                fill="currentColor": 현재 텍스트 색상으로 채우기
                d: SVG 경로 데이터 (복잡한 도형 정의) */}
            </svg>
            <span className="text-sm">검색 중...</span> {/* 로딩 텍스트: 
              text-sm: 작은 폰트 크기 */}
          </div>
        ) : ( // 일반 상태 UI
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"> {/* 검색 아이콘 SVG: 
            w-5 h-5: 크기 20px × 20px
            fill="currentColor": 현재 텍스트 색상으로 채우기
            viewBox="0 0 20 20": SVG 좌표계 정의 */}
            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" /> {/* 돋보기 아이콘 경로: 
              fillRule="evenodd": SVG 채우기 규칙
              d: 돋보기 모양의 경로 데이터
              clipRule="evenodd": 클리핑 규칙 */}
          </svg>
        )}
      </button>
    </div>
  )
}
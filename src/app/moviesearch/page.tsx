// pages/moviesearch/page.tsx - 영화 검색 메인 페이지
// 이 페이지는 영화 검색, 카테고리별 영화 목록, 슬라이더, 페이지네이션 기능을 제공합니다

'use client' // Next.js 클라이언트 컴포넌트: 브라우저에서 실행되어 사용자 상호작용과 상태 관리를 처리할 수 있는 컴포넌트

import { useEffect, useState } from 'react' // React Hooks: 컴포넌트 생명주기와 상태 관리를 위한 핵심 React 기능들
import {
  // API 함수들 import: TMDB API와 통신하는 다양한 영화 데이터 가져오기 함수들
  getPopularMovies, // 인기 영화 가져오기 함수
  getTopRatedMovies, // 최고 평점 영화 가져오기 함수
  getNowPlayingMovies, // 현재 상영 중인 영화 가져오기 함수
  getUpcomingMovies // 개봉 예정 영화 가져오기 함수
} from '@/lib/api/movieApi' // 커스텀 API 모듈에서 함수들을 가져옴
import { Movie } from '@/lib/types/movie' // TypeScript 타입 import: 영화 데이터의 구조를 정의하는 인터페이스
import MovieTabNav from '@/app/components/MovieTabNav' // 영화 카테고리 탭 네비게이션 컴포넌트
import MovieSlider from '@/app/components/MovieSlider' // 영화 슬라이더 컴포넌트
import MovieCardGrid from '@/app/components/MovieCardGrid' // 영화 카드 그리드 컴포넌트
import Searchbar from '@/app/components/SearchBar' // 검색바 컴포넌트

// 카테고리별 API 함수 매핑 객체: 각 카테고리명에 해당하는 API 함수를 연결
const categoryMap = {
  // 객체 리터럴: 카테고리명을 키로, API 함수를 값으로 하는 매핑 객체
  인기영화: getPopularMovies, // 인기 영화 카테고리 → getPopularMovies 함수 연결
  평점높은영화: getTopRatedMovies, // 평점 높은 영화 카테고리 → getTopRatedMovies 함수 연결
  '현재 상영중': getNowPlayingMovies, // 현재 상영 중 카테고리 → getNowPlayingMovies 함수 연결
  '개봉예정 영화': getUpcomingMovies // 개봉 예정 영화 카테고리 → getUpcomingMovies 함수 연결
}

export default function MovieSearchPage () {
  // 함수형 컴포넌트: 영화 검색 페이지의 메인 컴포넌트
  // React 상태 관리: 컴포넌트의 다양한 상태들을 useState Hook으로 관리
  const [movies, setMovies] = useState<Movie[]>([]) // 영화 목록 상태: 현재 표시할 영화들의 배열
  const [selectedCategory, setSelectedCategory] = useState<string>('') // 선택된 카테고리 상태: 현재 선택된 영화 카테고리
  const [currentPage, setCurrentPage] = useState<number>(1) // 현재 페이지 상태: 페이지네이션을 위한 현재 페이지 번호
  const [hasMore, setHasMore] = useState<boolean>(true) // 더 로드할 데이터 존재 여부: 페이지네이션 상태
  const [isLoading, setIsLoading] = useState<boolean>(false) // 로딩 상태: API 호출 중인지 나타내는 boolean 값
  const [searchResults, setSearchResults] = useState<Movie[]>([]) // 검색 결과 상태: 검색으로 찾은 영화들의 배열
  const [isSearchMode, setIsSearchMode] = useState<boolean>(false) // 검색 모드 상태: 검색 중인지 카테고리 보기 중인지 구분

  // 첫 번째 useEffect: 컴포넌트 마운트 시 초기 데이터 로드
  useEffect(() => {
    // useEffect Hook: 컴포넌트 생명주기와 연동되는 사이드 이펙트 처리
    // 첫 마운트 시 인기영화 30개 슬라이드용으로 불러오기
    const fetchInitial = async () => {
      // 비동기 함수: 초기 영화 데이터를 가져오는 함수
      try {
        // try-catch 블록: 에러 처리를 위한 JavaScript 문법
        const popular = await getPopularMovies() // 인기 영화 API 호출: TMDB에서 인기 영화 데이터 가져오기
        setMovies(popular.slice(0, 30)) // 상태 업데이트: 처음 30개만 슬라이더용으로 설정
        // slice(0, 30): 배열의 처음부터 30개 요소만 선택. 슬라이더에 적합한 개수로 제한
      } catch (error) {
        // 에러 처리: API 호출 실패 시 실행되는 블록
        console.error('인기 영화 로딩 실패:', error) // 에러 로깅: 개발자 도구에서 에러 정보 확인
      }
    }

    fetchInitial() // 함수 호출: useEffect 내부에서 즉시 실행
  }, []) // 의존성 배열: 빈 배열이므로 컴포넌트가 처음 마운트될 때만 실행

  // 두 번째 useEffect: 카테고리 변경 시 해당 카테고리의 영화 로드
  useEffect(() => {
    // useEffect Hook: selectedCategory 상태 변화를 감지하여 실행
    // 탭 클릭 시 해당 카테고리에 맞는 영화 다시 요청
    if (!selectedCategory) return // 조건부 실행: 카테고리가 선택되지 않았으면 함수 종료

    const fetchByCategory = async () => {
      // 비동기 함수: 선택된 카테고리에 맞는 영화를 가져오는 함수
      try {
        // try-catch 블록: 에러 처리
        setIsLoading(true) // 로딩 상태 시작: 사용자에게 로딩 중임을 알림
        setCurrentPage(1) // 페이지 초기화: 새로운 카테고리 선택 시 첫 페이지부터 시작
        setSearchResults([]) // 검색 결과 초기화: 이전 검색 결과를 지움
        setIsSearchMode(false) // 검색 모드 해제: 카테고리 보기 모드로 전환

        const fetchFunc = // API 함수 선택: 선택된 카테고리에 해당하는 API 함수를 가져옴
          categoryMap[selectedCategory as keyof typeof categoryMap] // 타입 단언: TypeScript에게 이 키가 categoryMap에 존재함을 알려줌

        if (fetchFunc) {
          // 함수 존재 여부 확인: 해당 카테고리의 API 함수가 있는지 확인
          const data = await fetchFunc(1) // API 호출: 선택된 카테고리의 첫 페이지 데이터 가져오기
          setMovies(data) // 영화 목록 업데이트: 새로 가져온 데이터로 상태 업데이트
          setHasMore(data.length >= 20) // 더 보기 버튼 표시 여부: 20개 이상이면 더 많은 데이터가 있음
        }
      } catch (error) {
        // 에러 처리
        console.error('카테고리 영화 로딩 실패:', error) // 에러 로깅
      } finally {
        // finally 블록: try-catch와 관계없이 항상 실행
        setIsLoading(false) // 로딩 상태 종료: 로딩 완료 후 상태 해제
      }
    }

    fetchByCategory() // 함수 호출: 카테고리 변경 시 즉시 실행
  }, [selectedCategory]) // 의존성 배열: selectedCategory가 변경될 때마다 실행

  // 더 보기 버튼 클릭 핸들러: 페이지네이션을 위한 함수
  const handleLoadMore = async () => {
    // 비동기 함수: 추가 영화를 로드하는 함수
    if (!selectedCategory || isLoading) return // 조건부 실행: 카테고리가 없거나 로딩 중이면 함수 종료

    try {
      // try-catch 블록: 에러 처리
      setIsLoading(true) // 로딩 상태 시작
      const nextPage = currentPage + 1 // 다음 페이지 계산: 현재 페이지 + 1
      const fetchFunc = // API 함수 선택: 현재 선택된 카테고리의 API 함수
        categoryMap[selectedCategory as keyof typeof categoryMap]

      if (fetchFunc) {
        // 함수 존재 여부 확인
        const newMovies = await fetchFunc(nextPage) // API 호출: 다음 페이지의 영화 데이터 가져오기

        if (newMovies.length > 0) {
          // 새로운 영화가 있는 경우
          setMovies(prev => [...prev, ...newMovies]) // 영화 목록 업데이트: 기존 영화에 새 영화 추가
          // 스프레드 연산자(...)를 사용하여 배열을 합침
          setCurrentPage(nextPage) // 현재 페이지 업데이트: 다음 페이지로 이동
          setHasMore(newMovies.length >= 20) // 더 보기 버튼 표시 여부: 20개 미만이면 마지막 페이지
        } else {
          // 새로운 영화가 없는 경우
          setHasMore(false) // 더 보기 버튼 숨김: 더 이상 로드할 데이터가 없음
        }
      }
    } catch (error) {
      // 에러 처리
      console.error('더 보기 로딩 실패:', error) // 에러 로깅
    } finally {
      // finally 블록
      setIsLoading(false) // 로딩 상태 종료
    }
  }

  // 검색 결과 처리 함수: SearchBar 컴포넌트에서 호출되는 콜백
  const handleSearchResults = (results: Movie[]) => {
    // 검색 결과를 받아서 처리하는 함수
    setSearchResults(results) // 검색 결과 상태 업데이트: 받은 결과로 상태 설정
    setIsSearchMode(true) // 검색 모드 활성화: 검색 결과 표시 모드로 전환
  }

  // 검색 시작 처리 함수: SearchBar 컴포넌트에서 호출되는 콜백
  const handleSearchStart = () => {
    // 검색이 시작될 때 실행되는 함수
    setIsSearchMode(true) // 검색 모드 활성화: 검색 중임을 나타내는 상태 설정
  }

  // 검색 종료 처리 함수: SearchBar 컴포넌트에서 호출되는 콜백
  const handleSearchEnd = () => {
    // 검색이 종료될 때 실행되는 함수
    // 검색이 끝났을 때의 처리 (현재는 비어있음)
  }

  return (
    // JSX 반환: React 컴포넌트의 UI 구조
    <div className='font-sans flex flex-col min-h-screen bg-black text-white'>
      {' '}
      {/* 페이지 컨테이너: 
      font-sans: 시스템 폰트 사용
      flex flex-col: Flexbox 레이아웃, 세로 방향 정렬
      min-h-screen: 최소 높이를 화면 전체로 설정
      bg-black text-white: 검은 배경, 흰색 텍스트 */}
      <main className='flex flex-col items-center justify-start flex-1 relative pt-20'>
        {' '}
        {/* 메인 콘텐츠 영역: 
        flex flex-col: 세로 방향 Flexbox 레이아웃
        items-center: 가로 중앙 정렬
        justify-start: 세로 상단 정렬
        flex-1: 남은 공간을 모두 차지
        relative: 포지셔닝의 기준점 설정
        pt-20: 상단 패딩 80px (네비게이션 바와의 간격) */}
        {/* 배경 그라데이션 오버레이 */}
        <div className='absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black/40 z-0'></div>{' '}
        {/* 배경 오버레이: 
          absolute inset-0: 절대 위치로 전체 영역 차지
          bg-gradient-to-b: 세로 방향 그라데이션
          from-black via-black/80 to-black/40: 검은색에서 투명도가 다른 검은색으로 변화
          z-0: z-index로 레이어 순서 제어 (배경으로 설정) */}
        {/* 메인 콘텐츠 */}
        <div className='relative z-10 flex flex-col items-center justify-start w-full max-w-4xl mx-auto px-8'>
          {' '}
          {/* 콘텐츠 컨테이너: 
          relative z-10: 상대 위치, z-index로 그라데이션 위에 배치
          flex flex-col: 세로 방향 Flexbox 레이아웃
          items-center: 가로 중앙 정렬
          justify-start: 세로 상단 정렬
          w-full max-w-4xl: 전체 너비 사용하되 최대 너비 제한 (896px)
          mx-auto: 좌우 마진 자동으로 중앙 정렬
          px-8: 좌우 패딩 32px */}
          {/* 제목 */}
          <h1 className='text-4xl md:text-6xl font-bold text-white mb-8 text-center'>
            {' '}
            {/* 페이지 제목: 
            text-4xl md:text-6xl: 반응형 텍스트 크기 (모바일 36px, 데스크톱 60px)
            font-bold: 굵은 폰트
            text-white: 흰색 텍스트
            mb-8: 아래쪽 마진 32px
            text-center: 텍스트 중앙 정렬 */}
            영화 검색 {/* 페이지 제목 텍스트 */}
          </h1>
          <Searchbar // 검색바 컴포넌트: 영화 검색 기능을 제공하는 컴포넌트
            onSearchResults={handleSearchResults} // 검색 결과 콜백: 검색 결과를 받아서 처리하는 함수
            onSearchStart={handleSearchStart} // 검색 시작 콜백: 검색이 시작될 때 실행되는 함수
            onSearchEnd={handleSearchEnd} // 검색 종료 콜백: 검색이 종료될 때 실행되는 함수
          />
          {!isSearchMode && ( // 조건부 렌더링: 검색 모드가 아닐 때만 탭 네비게이션 표시
            <MovieTabNav // 영화 카테고리 탭 네비게이션 컴포넌트
              selected={selectedCategory} // 선택된 카테고리: 현재 활성화된 탭
              onSelect={setSelectedCategory} // 카테고리 선택 핸들러: 탭 클릭 시 실행되는 함수
            />
          )}
          {/* 검색 결과 또는 탭 결과 표시 */}
          {isSearchMode ? ( // 삼항 연산자를 사용한 조건부 렌더링: 검색 모드인지 카테고리 모드인지 구분
            <div className='w-full mt-6'>
              {' '}
              {/* 검색 결과 컨테이너: 
              w-full: 전체 너비 사용
              mt-6: 상단 마진 24px */}
              {searchResults.length > 0 ? ( // 조건부 렌더링: 검색 결과가 있는 경우와 없는 경우 구분
                <>
                  <h2 className='text-2xl font-bold mb-4'>
                    {' '}
                    {/* 검색 결과 제목: 
                    text-2xl: 큰 폰트 크기 (24px)
                    font-bold: 굵은 폰트
                    mb-4: 아래쪽 마진 16px */}
                    검색 결과 ({searchResults.length}개){' '}
                    {/* 검색 결과 제목과 개수 표시 */}
                  </h2>
                  <MovieCardGrid // 영화 카드 그리드 컴포넌트: 검색 결과를 그리드 형태로 표시
                    movies={searchResults} // 영화 배열: 검색 결과 영화들
                    onLoadMore={() => {}} // 더 보기 함수: 검색 결과에는 페이지네이션 없으므로 빈 함수
                    hasMore={false} // 더 로드할 데이터 없음: 검색 결과는 한 번에 모두 표시
                    isLoading={false} // 로딩 상태 없음: 검색 결과는 이미 로드된 상태
                  />
                </>
              ) : (
                // 검색 결과가 없는 경우
                <div className='text-center py-8'>
                  {' '}
                  {/* 빈 결과 컨테이너: 
                  text-center: 텍스트 중앙 정렬
                  py-8: 위아래 패딩 32px */}
                  <p className='text-gray-400 text-lg'>검색 결과가 없습니다.</p>{' '}
                  {/* 빈 결과 메시지: 
                    text-gray-400: 회색 텍스트
                    text-lg: 큰 폰트 크기 (18px) */}
                  <p className='text-gray-500 text-sm mt-2'>
                    {' '}
                    {/* 안내 메시지: 
                    text-gray-500: 더 연한 회색 텍스트
                    text-sm: 작은 폰트 크기 (14px)
                    mt-2: 상단 마진 8px */}
                    다른 검색어를 시도해보세요. {/* 사용자 안내 텍스트 */}
                  </p>
                </div>
              )}
            </div>
          ) : selectedCategory === '' ? ( // 카테고리가 선택되지 않은 경우 (초기 상태)
            <MovieSlider movies={movies} /> // 영화 슬라이더 컴포넌트: 초기 인기 영화들을 슬라이더로 표시
          ) : (
            // 카테고리가 선택된 경우
            <MovieCardGrid // 영화 카드 그리드 컴포넌트: 선택된 카테고리의 영화들을 그리드로 표시
              movies={movies} // 영화 배열: 현재 카테고리의 영화들
              onLoadMore={handleLoadMore} // 더 보기 함수: 페이지네이션을 위한 함수
              hasMore={hasMore} // 더 로드할 데이터 존재 여부: 페이지네이션 상태
              isLoading={isLoading} // 로딩 상태: API 호출 중인지 여부
            />
          )}
        </div>
      </main>
    </div>
  )
}

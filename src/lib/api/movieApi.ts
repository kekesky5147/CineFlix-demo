// src/lib/api/movieApi.ts - TMDB API와 통신하는 함수들을 모아놓은 모듈
import { Movie } from "@/lib/types/movie" // TypeScript 타입 import: 영화 데이터의 구조를 정의하는 인터페이스

// 영화 검색 API 함수: 사용자가 입력한 검색어로 TMDB API에서 영화를 검색하는 비동기 함수
export async function searchMovies(query: string) {
  // async/await 패턴: 비동기 프로그래밍의 핵심. API 호출은 시간이 걸리므로 비동기 처리 필요
  const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY // 환경변수에서 API 키 가져오기: 보안을 위해 API 키를 코드에 직접 쓰지 않고 환경변수로 관리

  if (!API_KEY) {
    // API 키 유효성 검사: 환경변수가 설정되지 않았을 때 에러 처리
    throw new Error("TMDB API 키가 설정되지 않았습니다.") // Error 객체 생성: JavaScript의 기본 에러 클래스 사용
  }

  const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
    query
  )}&language=ko-KR&page_size=20` // URL 구성: 템플릿 리터럴을 사용한 동적 URL 생성
  // encodeURIComponent(): URL에 안전하지 않은 문자를 인코딩하여 보안 강화
  // language=ko-KR: 한국어 결과 요청
  // page_size=20: 한 번에 20개 결과 요청

  try {
    // try-catch 블록: JavaScript의 에러 처리 문법. API 호출 중 발생할 수 있는 오류를 안전하게 처리
    const response = await fetch(url) // fetch API: 브라우저 내장 함수로 HTTP 요청을 보내는 현대적인 방법
    if (!response.ok) {
      // HTTP 상태 코드 확인: 200-299 범위가 아닌 경우 에러 처리
      throw new Error("영화 검색에 실패했습니다.") // 사용자 친화적인 에러 메시지
    }

    const data = await response.json() // JSON 파싱: 응답 데이터를 JavaScript 객체로 변환
    return data.results as Movie[] // 타입 단언: TypeScript에게 이 데이터가 Movie 배열임을 알려줌
  } catch (error) {
    // catch 블록: try 블록에서 발생한 에러를 처리
    console.error("영화 검색 오류:", error) // 에러 로깅: 개발자 도구에서 에러 정보 확인 가능
    throw error // 에러 재발생: 상위 컴포넌트에서 에러를 처리할 수 있도록 에러를 다시 던짐
  }
}

// 인기 영화 가져오기: TMDB API의 popular 엔드포인트를 사용하여 인기 영화 목록을 가져오는 함수
export async function getPopularMovies(page: number = 1) {
  // 기본 매개변수: page=1로 기본값 설정. ES6+ 문법
  const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY // 환경변수에서 API 키 가져오기

  if (!API_KEY) {
    // API 키 유효성 검사
    throw new Error("TMDB API 키가 설정되지 않았습니다.")
  }

  const url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=ko-KR&page=${page}&page_size=20` // 인기 영화 API 엔드포인트

  try {
    // 에러 처리 블록
    const response = await fetch(url) // HTTP GET 요청
    if (!response.ok) {
      // 응답 상태 확인
      throw new Error("인기 영화를 가져오는데 실패했습니다.")
    }

    const data = await response.json() // JSON 응답 파싱
    // 정확히 20개만 반환: slice(0, 20)로 배열의 처음 20개 요소만 반환하여 일관된 데이터 크기 보장
    return (data.results as Movie[]).slice(0, 20)
  } catch (error) {
    // 에러 처리
    console.error("인기 영화 가져오기 오류:", error)
    throw error
  }
}

// 최고 평점 영화 가져오기: TMDB API의 top_rated 엔드포인트를 사용하여 높은 평점의 영화 목록을 가져오는 함수
export async function getTopRatedMovies(page: number = 1) {
  // 페이지네이션 지원: page 매개변수로 페이지 번호 전달
  const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY // 환경변수에서 API 키 가져오기

  if (!API_KEY) {
    // API 키 유효성 검사
    throw new Error("TMDB API 키가 설정되지 않았습니다.")
  }

  const url = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=ko-KR&page=${page}&page_size=20` // 최고 평점 영화 API 엔드포인트

  try {
    // 에러 처리 블록
    const response = await fetch(url) // HTTP GET 요청
    if (!response.ok) {
      // 응답 상태 확인
      throw new Error("최고 평점 영화를 가져오는데 실패했습니다.")
    }

    const data = await response.json() // JSON 응답 파싱
    // 정확히 20개만 반환: 일관된 UI를 위해 항상 20개의 영화만 반환
    return (data.results as Movie[]).slice(0, 20)
  } catch (error) {
    // 에러 처리
    console.error("최고 평점 영화 가져오기 오류:", error)
    throw error
  }
}

// 현재 상영 중인 영화 가져오기: TMDB API의 now_playing 엔드포인트를 사용하여 현재 극장에서 상영 중인 영화 목록을 가져오는 함수
export async function getNowPlayingMovies(page: number = 1) {
  // 페이지네이션 지원
  const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY // 환경변수에서 API 키 가져오기

  if (!API_KEY) {
    // API 키 유효성 검사
    throw new Error("TMDB API 키가 설정되지 않았습니다.")
  }

  const url = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=${page}&page_size=20` // 현재 상영 중인 영화 API 엔드포인트

  try {
    // 에러 처리 블록
    const response = await fetch(url) // HTTP GET 요청
    if (!response.ok) {
      // 응답 상태 확인
      throw new Error("현재 상영 중인 영화를 가져오는데 실패했습니다.")
    }

    const data = await response.json() // JSON 응답 파싱
    // 정확히 20개만 반환: UI 일관성을 위해 항상 20개의 영화만 반환
    return (data.results as Movie[]).slice(0, 20)
  } catch (error) {
    // 에러 처리
    console.error("현재 상영 중인 영화 가져오기 오류:", error)
    throw error
  }
}

// 개봉 예정 영화 가져오기: TMDB API의 upcoming 엔드포인트를 사용하여 곧 개봉할 영화 목록을 가져오는 함수
export async function getUpcomingMovies(page: number = 1) {
  // 페이지네이션 지원
  const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY // 환경변수에서 API 키 가져오기

  if (!API_KEY) {
    // API 키 유효성 검사
    throw new Error("TMDB API 키가 설정되지 않았습니다.")
  }

  const url = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=ko-KR&page=${page}&page_size=20` // 개봉 예정 영화 API 엔드포인트

  try {
    // 에러 처리 블록
    const response = await fetch(url) // HTTP GET 요청
    if (!response.ok) {
      // 응답 상태 확인
      throw new Error("개봉 예정 영화를 가져오는데 실패했습니다.")
    }

    const data = await response.json() // JSON 응답 파싱
    // 정확히 20개만 반환: 일관된 사용자 경험을 위해 항상 20개의 영화만 반환
    return (data.results as Movie[]).slice(0, 20)
  } catch (error) {
    // 에러 처리
    console.error("개봉 예정 영화 가져오기 오류:", error)
    throw error
  }
}

// 영화 상세 정보 가져오기: 특정 영화의 ID를 사용하여 해당 영화의 상세 정보를 가져오는 함수
export async function getMovieDetails(id: string) {
  // 영화 ID를 매개변수로 받음: URL에서 동적으로 전달되는 영화 ID
  const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY // 환경변수에서 API 키 가져오기
  if (!API_KEY) throw new Error("TMDB API 키가 설정되지 않았습니다.") // 간단한 에러 처리: 한 줄로 처리 가능한 경우

  const response = await fetch(
    // HTTP GET 요청: 특정 영화의 상세 정보를 가져오는 API 호출
    `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=ko-KR` // 템플릿 리터럴을 사용한 동적 URL 생성
  )

  if (!response.ok) {
    // HTTP 상태 코드 확인
    throw new Error("영화 상세 정보를 가져오지 못했습니다.") // 사용자 친화적인 에러 메시지
  }

  const data = await response.json() // JSON 응답 파싱: 영화의 상세 정보를 JavaScript 객체로 변환
  return data // 상세 정보 반환: 이 함수는 Movie 타입이 아닌 더 상세한 정보를 반환하므로 타입 단언 없이 반환
}

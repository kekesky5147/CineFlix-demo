// src/lib/types/movie.ts - 영화 관련 데이터의 TypeScript 타입 정의 파일
// TypeScript의 타입 시스템을 활용하여 데이터 구조를 명확히 정의하고 타입 안전성을 확보

export type Movie = {
  // Movie 타입 정의: TypeScript의 type alias를 사용하여 영화 데이터의 구조를 정의
  id: number // 고유 ID: TMDB API에서 제공하는 영화의 고유 식별자. number 타입으로 정수값만 허용
  title: string // 영화 제목: 한국어로 번역된 영화 제목. string 타입으로 텍스트 데이터
  original_title: string // 원제: 원어로 된 원본 제목. string 타입으로 텍스트 데이터
  release_date: string // 개봉일: ISO 8601 형식의 날짜 문자열 (예: "2023-12-25"). string 타입으로 날짜 정보
  overview: string // 줄거리 설명: 영화의 간단한 줄거리나 설명. string 타입으로 긴 텍스트 데이터
  poster_path: string | null // 포스터 이미지 경로: 영화 포스터 이미지의 URL 경로. string 또는 null 타입 (포스터가 없는 경우 null)
  backdrop_path: string | null // 배경 이미지 경로: 영화 배경 이미지의 URL 경로. string 또는 null 타입 (배경 이미지가 없는 경우 null)
  vote_average: number // 평점: TMDB에서 계산된 영화의 평균 평점 (0-10 스케일). number 타입으로 소수점 포함 가능
  genre_ids: number[] // 장르 ID 배열: 영화가 속한 장르들의 ID 목록. number[] 타입으로 숫자 배열
  original_language: string // 원어: 영화의 원본 언어 코드 (예: "en", "ko", "ja"). string 타입으로 언어 식별자
}

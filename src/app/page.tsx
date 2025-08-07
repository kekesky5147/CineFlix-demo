'use client' // Next.js 13+ App Router에서 클라이언트 컴포넌트임을 명시. 서버 사이드 렌더링이 아닌 브라우저에서 실행되는 컴포넌트
import Footer from './components/Footer' // 재사용 가능한 Footer 컴포넌트를 import. 컴포넌트 기반 아키텍처의 핵심 개념
// 처음에 API데이터 테스트 해보기 위한 코드(API연결테스트 및 받아오는 데이터 종류 확인 )
// import { useEffect } from 'react' // React Hook: 컴포넌트가 마운트/언마운트될 때 실행되는 사이드 이펙트를 처리
// import { searchMovie } from '@/lib/api/movieApi' // 커스텀 API 함수: 외부 API(TMDB)와 통신하는 함수

export default function Home () {
  // React 함수형 컴포넌트: ES6+ 화살표 함수 문법. 컴포넌트명은 대문자로 시작해야 함
  // useEffect(() => { // React Hook: 컴포넌트 생명주기와 연동되는 이펙트 처리
  //   async function fetchTest() { // 비동기 함수: API 호출은 시간이 걸리므로 async/await 패턴 사용
  //     try { // JavaScript 에러 처리: try-catch 블록으로 예외 상황 처리
  //       const result = await searchMovie('기생충') // await: Promise가 완료될 때까지 기다림. 비동기 프로그래밍의 핵심
  //       console.log(JSON.stringify(result[0], null, 2)) // 첫 번째 영화 보기 - JSON.stringify: 객체를 문자열로 변환, null, 2는 들여쓰기 옵션
  //     } catch (err) { // catch: 에러가 발생했을 때 실행되는 블록
  //       console.error('API 에러:', err) // console.error: 개발자 도구에서 에러 로그 출력
  //     }
  //   }

  //   fetchTest() // 함수 호출: useEffect 내부에서 즉시 실행
  // }, []) // 의존성 배열: 빈 배열이므로 컴포넌트가 처음 마운트될 때만 실행

  return (
    // JSX 반환: React에서 UI를 표현하는 문법. HTML과 유사하지만 JavaScript 내부에서 사용
    <div className='font-sans flex flex-col min-h-screen bg-black text-white'>
      {' '}
      {/* Tailwind CSS 클래스들: 
      font-sans: 시스템 폰트 사용
      flex flex-col: Flexbox 레이아웃, 세로 방향 정렬
      min-h-screen: 최소 높이를 화면 전체로 설정
      bg-black text-white: 검은 배경, 흰색 텍스트 */}
      <main className='flex flex-col items-center justify-center flex-1 relative'>
        {' '}
        {/* main 태그: 시맨틱 HTML, 주요 콘텐츠 영역을 의미
        items-center justify-center: Flexbox로 가로세로 중앙 정렬
        flex-1: 남은 공간을 모두 차지
        relative: 포지셔닝의 기준점 설정 */}
        {/* 배경 그라데이션 오버레이 */}
        <div className='absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black/40 z-0'></div>{' '}
        {/* 
          absolute inset-0: 절대 위치로 전체 영역 차지
          bg-gradient-to-b: 세로 방향 그라데이션
          from-black via-black/80 to-black/40: 검은색에서 투명도가 다른 검은색으로 변화
          z-0: z-index로 레이어 순서 제어 */}
        {/* 메인 콘텐츠 */}
        <div className='relative z-10 flex flex-col items-center justify-center w-full max-w-4xl mx-auto px-8'>
          {' '}
          {/* 
          relative z-10: 상대 위치, z-index로 그라데이션 위에 배치
          max-w-4xl: 최대 너비 제한 (896px)
          mx-auto: 좌우 마진 자동으로 중앙 정렬
          px-8: 좌우 패딩 32px */}
          {/* 제목 */}
          <h1 className='text-6xl md:text-8xl font-bold text-white mb-16 text-center bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text '>
            {' '}
            {/* 
            text-6xl md:text-8xl: 반응형 텍스트 크기 (모바일 60px, 데스크톱 96px)
            font-bold: 굵은 폰트
            mb-16: 아래쪽 마진 64px
            text-center: 텍스트 중앙 정렬
            bg-gradient-to-r: 가로 방향 그라데이션 배경
            from-red-600 to-pink-600: 빨간색에서 핑크색으로
            bg-clip-text: 배경을 텍스트 영역에만 적용 (텍스트에만 그라데이션 적용) */}
            CineFlix {/* 브랜드명: 영화 관련 서비스임을 나타내는 이름 */}
          </h1>
        </div>
      </main>
      <Footer />{' '}
      {/* Footer 컴포넌트: 재사용 가능한 컴포넌트로 분리하여 코드의 모듈화와 유지보수성 향상 */}
    </div>
  )
}

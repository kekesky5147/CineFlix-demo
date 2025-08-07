// components/Footer.tsx - 웹사이트 하단 푸터 컴포넌트
// 이 컴포넌트는 웹사이트의 하단에 위치하며, 저작권 정보와 기타 하단 정보를 표시합니다

import React from 'react' // React 라이브러리 import: React 컴포넌트를 사용하기 위한 기본 라이브러리

const Footer = () => {
  // 함수형 컴포넌트: 화살표 함수 문법을 사용한 React 컴포넌트 정의
  return (
    // JSX 반환: React 컴포넌트의 UI 구조
    <div className='text-center mx-auto max-w-4xl border-t border-gray-400 py-5 text-sm mb-25'>
      {' '}
      {/* 푸터 컨테이너: 
      text-center: 텍스트 중앙 정렬. 푸터 내용을 가로 중앙에 배치
      mx-auto: 좌우 마진 자동으로 중앙 정렬. 컨테이너를 화면 중앙에 배치
      max-w-4xl: 최대 너비 제한 (896px). 푸터의 최대 너비를 제한하여 가독성 향상
      border-t border-gray-400: 상단 테두리 (회색). 푸터를 상단 콘텐츠와 구분하는 선
      py-5: 위아래 패딩 20px. 푸터 내부의 세로 여백
      text-sm: 작은 폰트 크기 (14px). 푸터 텍스트의 크기
      mb-25: 하단 마진 100px. 푸터 아래 여백 (페이지 하단 여백) */}
      <p>Copyright @ 2025, CineFlix - All Right Reserver.</p>{' '}
      {/* 저작권 텍스트: 
        p 태그: 단락 요소. 저작권 정보를 담는 텍스트 요소
        Copyright @ 2025: 저작권 표시와 연도
        CineFlix: 웹사이트/앱의 브랜드명
        All Right Reserver: 모든 권리 보유 표시 (일반적으로 "All Rights Reserved"가 정확한 표현) */}
    </div>
  )
}

export default Footer // 기본 내보내기: 다른 컴포넌트에서 이 푸터 컴포넌트를 import할 수 있도록 내보내기

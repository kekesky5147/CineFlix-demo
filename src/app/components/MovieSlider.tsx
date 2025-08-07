'use client' // Next.js 클라이언트 컴포넌트: 브라우저에서 실행되어 사용자 상호작용과 애니메이션을 처리할 수 있는 컴포넌트

import Slider from 'react-slick' // react-slick 라이브러리: React용 캐러셀/슬라이더 컴포넌트. 복잡한 슬라이더 기능을 쉽게 구현
import Image from 'next/image' // Next.js Image 컴포넌트: 이미지 최적화, 지연 로딩, 반응형 이미지 등을 자동으로 처리
import { Movie } from '@/lib/types/movie' // TypeScript 타입 import: 영화 데이터의 구조를 정의하는 인터페이스
import Link from 'next/link' // Next.js Link 컴포넌트: 클라이언트 사이드 라우팅을 위한 최적화된 링크 컴포넌트
import 'slick-carousel/slick/slick.css' // react-slick 기본 CSS: 슬라이더의 기본 스타일과 기능을 제공
import 'slick-carousel/slick/slick-theme.css' // react-slick 테마 CSS: 슬라이더의 추가 스타일과 테마를 제공

type Props = {
  // TypeScript 타입 정의: 컴포넌트가 받을 props의 타입을 정의하여 타입 안전성 확보
  movies: Movie[] // 영화 배열: Movie 타입의 배열로 영화 데이터를 받음
}

export default function MovieSlider ({ movies }: Props) {
  // 함수형 컴포넌트: props 구조 분해 할당으로 movies 배열을 받음
  const settings = {
    // react-slick 설정 객체: 슬라이더의 동작과 스타일을 정의하는 설정
    dots: true, // 점 네비게이션 표시: 슬라이더 하단에 현재 슬라이드 위치를 나타내는 점들 표시
    infinite: true, // 무한 루프: 마지막 슬라이드에서 다음으로 넘어가면 첫 번째 슬라이드로 돌아가는 무한 루프
    speed: 2000, // 애니메이션 속도: 슬라이드 전환 애니메이션의 지속 시간 (밀리초)
    slidesToShow: 6, // 한 번에 보여줄 슬라이드 수: 화면에 동시에 표시될 영화 포스터의 개수
    slidesToScroll: 1, // 한 번에 넘길 슬라이드 수: 한 번의 전환으로 넘어갈 슬라이드의 개수
    autoplay: true, // 자동 재생: 슬라이더가 자동으로 다음 슬라이드로 넘어가는 기능 활성화
    autoplaySpeed: 0, // 자동 재생 속도: 자동 재생 간격 (0은 연속 재생을 의미)
    arrows: false, // 화살표 버튼 비활성화: 좌우 화살표 네비게이션 버튼을 숨김
    centerMode: true, // 중앙 모드: 현재 슬라이드를 중앙에 배치하고 양옆에 다른 슬라이드 일부를 보여주는 모드
    centerPadding: '0', // 중앙 패딩: 중앙 슬라이드 주변의 패딩 설정
    focusOnSelect: false, // 선택 포커스 비활성화: 슬라이드 클릭 시 해당 슬라이드로 자동 이동하는 기능 비활성화
    cssEase: 'linear', // CSS 이징: 애니메이션의 가속도 곡선을 선형으로 설정하여 일정한 속도로 이동
    pauseOnHover: false, // 호버 시 일시정지 비활성화: 마우스 오버 시 자동 재생이 멈추지 않도록 설정
    responsive: [
      // 반응형 설정: 화면 크기에 따라 슬라이더 설정을 변경하는 배열
      {
        breakpoint: 1024, // 태블릿 크기 (1024px 이하)
        settings: {
          slidesToShow: 4, // 태블릿에서는 4개 슬라이드 표시
          centerMode: true, // 중앙 모드 유지
          centerPadding: '0' // 중앙 패딩 유지
        }
      },
      {
        breakpoint: 768, // 모바일 크기 (768px 이하)
        settings: {
          slidesToShow: 2, // 모바일에서는 2개 슬라이드 표시
          centerMode: true, // 중앙 모드 유지
          centerPadding: '0' // 중앙 패딩 유지
        }
      }
    ]
  }

  return (
    // JSX 반환: React 컴포넌트의 UI 구조
    <div className='w-full mt-40'>
      {' '}
      {/* 슬라이더 컨테이너: 
      w-full: 전체 너비 사용
      mt-40: 상단 마진 160px (다른 콘텐츠와의 간격) */}
      <style jsx>{`
        // styled-jsx: 컴포넌트 스코프 CSS를 JavaScript 내부에서 정의
        .slick-slide {
          // 모든 슬라이드에 적용되는 기본 스타일
          transition: all 0.3s ease; // CSS 트랜지션: 모든 속성 변화에 0.3초의 부드러운 애니메이션 적용
          transform: scale(0.8); // 크기 축소: 기본 슬라이드는 80% 크기로 표시
          opacity: 0.6; // 투명도: 기본 슬라이드는 60% 투명도로 표시
        }
        .slick-center {
          // 중앙 슬라이드 스타일 (현재 활성 슬라이드)
          transform: scale(
            1.2
          ) !important; // 크기 확대: 중앙 슬라이드는 120% 크기로 강조
          opacity: 1 !important; // 완전 불투명: 중앙 슬라이드는 완전히 불투명하게 표시
          z-index: 10; // z-index: 다른 슬라이드보다 위에 표시
        }
        .slick-slide:not(.slick-center) {
          // 중앙이 아닌 슬라이드 스타일
          transform: scale(0.8); // 크기 축소: 중앙이 아닌 슬라이드는 80% 크기
          opacity: 0.6; // 투명도: 중앙이 아닌 슬라이드는 60% 투명도
        }
        .slick-slide:hover {
          // 슬라이드 호버 효과
          transform: scale(
            0.9
          ); // 호버 시 크기 증가: 마우스 오버 시 90% 크기로 확대
          opacity: 0.8; // 호버 시 투명도 증가: 마우스 오버 시 80% 투명도
        }
        .slick-center:hover {
          // 중앙 슬라이드 호버 효과
          transform: scale(
            1.3
          ) !important; // 중앙 슬라이드 호버 시 더 큰 크기: 130% 크기로 확대
        }
        .slick-dots {
          // 점 네비게이션 스타일
          bottom: -40px; // 하단 위치: 슬라이더 하단 40px 아래에 배치
        }
        .slick-dots li button:before {
          // 점 네비게이션 버튼 스타일
          color: white; // 점 색상: 흰색으로 설정
        }
        .slick-dots li.slick-active button:before {
          // 활성 점 스타일
          color: #ef4444; // 활성 점 색상: 빨간색으로 설정하여 현재 위치 강조
        }
        .slick-prev, // 이전 화살표 버튼 스타일 (사용하지 않음)
        .slick-next {
          // 다음 화살표 버튼 스타일 (사용하지 않음)
          z-index: 20; // 높은 z-index: 다른 요소들 위에 표시
        }
        .slick-prev:before, // 이전 화살표 아이콘 스타일
        .slick-next:before {
          // 다음 화살표 아이콘 스타일
          color: #ef4444; // 화살표 색상: 빨간색으로 설정
          font-size: 24px; // 화살표 크기: 24px로 설정
        }
        .slick-track {
          // 슬라이더 트랙 스타일
          transition: transform 0.05s linear !important; // 트랙 전환: 매우 빠른 선형 애니메이션으로 부드러운 이동
        }
        .slick-list {
          // 슬라이더 리스트 컨테이너 스타일
          overflow: visible !important; // 오버플로우 표시: 슬라이드가 컨테이너 밖으로 나가도 표시되도록 설정
        }
        .slick-slide {
          // 슬라이드 성능 최적화
          will-change: transform; // CSS 최적화: transform 속성이 변경될 것임을 브라우저에 미리 알림
        }
      `}</style>
      <Slider {...settings}>
        {' '}
        {/* react-slick Slider 컴포넌트: 설정 객체를 spread 연산자로 전달 */}
        {movies.map(
          (
            movie // 배열 매핑: movies 배열의 각 영화를 슬라이드로 변환
          ) => (
            <div key={movie.id} className='px-2'>
              {' '}
              {/* 슬라이드 컨테이너: 
            key: React의 리스트 렌더링에서 각 요소를 구분하는 고유 키
            px-2: 좌우 패딩 8px */}
              <Link href={`/moviesearch/detail/${movie.id}`}>
                {' '}
                {/* Next.js Link 컴포넌트: 영화 상세 페이지로 이동하는 링크
              href: 동적 라우팅을 사용하여 영화 ID를 URL에 포함 */}
                <div className='bg-zinc-900 rounded-lg overflow-hidden hover:scale-120 transition-transform duration-300'>
                  {' '}
                  {/* 영화 카드 컨테이너: 
                bg-zinc-900: 어두운 배경색
                rounded-lg: 둥근 모서리
                overflow-hidden: 내용이 넘치면 숨김
                hover:scale-120: 호버 시 120% 크기로 확대
                transition-transform duration-300: 0.3초 동안 부드러운 크기 변화 애니메이션 */}
                  {movie.poster_path ? (
                    <div className='w-full h-[400px] relative'>
                      <Image
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        fill
                        className='object-cover'
                      />
                    </div>
                  ) : (
                    <div className='w-full h-[400px] bg-gray-700 flex items-center justify-center text-sm text-gray-400'>
                      포스터 없음
                    </div>
                  )}
                </div>
              </Link>
            </div>
          )
        )}
      </Slider>
    </div>
  )
}

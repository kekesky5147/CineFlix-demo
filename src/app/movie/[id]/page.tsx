// src/app/movie/[id]/page.tsx

import { getMovieDetails } from '@/lib/api/movieApi'
import Image from 'next/image'

type Props = {
  params: {
    id: string
  }
}

export default async function MovieDetailPage ({ params }: Props) {
  const movie = await getMovieDetails(params.id)

  return (
    <div className='min-h-screen bg-black text-white p-6'>
      <div className='max-w-4xl mx-auto flex flex-col md:flex-row gap-8'>
        {/* 포스터 */}
        {movie.poster_path ? (
          <Image
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            width={300}
            height={450}
            className='rounded'
          />
        ) : (
          <div className='w-[300px] h-[450px] bg-gray-700 flex items-center justify-center text-sm text-gray-400'>
            포스터 없음
          </div>
        )}

        {/* 영화 정보 */}
        <div className='flex flex-col gap-4'>
          <h1 className='text-4xl font-bold'>{movie.title}</h1>
          <p className='text-sm text-gray-400'>{movie.release_date}</p>
          <p className='text-yellow-400 font-semibold'>
            평점: {movie.vote_average?.toFixed(1)} / 10
          </p>
          <p className='text-base leading-relaxed'>
            {movie.overview || '줄거리 정보가 없습니다.'}
          </p>
        </div>
      </div>
    </div>
  )
}

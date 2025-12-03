import { useQuery } from "@tanstack/react-query"
import { fetchMovieInfo } from "../../api/Movie"
import { useParams } from "react-router-dom"
import { queryClient } from "../../api/queryClient"
import { MovieCard } from "./MovieCrad"

export const FetchMovieCard = () => {
  const { movieId } = useParams<{movieId: string}>()

  const MovieCardQuery = useQuery(
    {
      queryFn: () => fetchMovieInfo(Number(movieId)),
      queryKey: ['movie', movieId] 
    },
    queryClient
  )

  switch(MovieCardQuery.status) {
    case 'pending':
      return <div>Loading...</div>

    case 'success':
      return <MovieCard data={MovieCardQuery.data}/>

    case 'error':
      console.error(MovieCardQuery.error);
      <button onClick={() => MovieCardQuery.refetch()}>Перезапустить</button>
  }
}
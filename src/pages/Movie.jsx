import Header from '../components/Header'
import RightSidebar from '../components/RightSidebar'
import LeftSidebar from '../components/Leftsidebar'
import { FaPlay, FaStar, FaHeart } from 'react-icons/fa'

const Movie = () => {
  const movies = [
    {
      id: 1,
      title: 'Inception',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 8.8,
      genre: 'Sci-Fi',
      year: 2010,
    },
    {
      id: 2,
      title: 'The Dark Knight',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 9.0,
      genre: 'Action',
      year: 2008,
    },
    {
      id: 3,
      title: 'The Shawshank Redemption',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 9.3,
      genre: 'Drama',
      year: 1994,
    },
    {
      id: 4,
      title: 'Interstellar',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 8.6,
      genre: 'Sci-Fi',
      year: 2014,
    },
    {
      id: 5,
      title: 'Pulp Fiction',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 8.9,
      genre: 'Crime',
      year: 1994,
    },
    {
      id: 6,
      title: 'Avatar',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 7.8,
      genre: 'Action',
      year: 2009,
    },
  ]

  return (
    <div className='page'>
      <LeftSidebar />
      <div className='page__main'>
        <Header />
        <div className='page__content'>
          <div className='section'>
            <div className='section__header'>
              <h1>Movies</h1>
              <div className='section__filters'>
                <select className='filter'>
                  <option>All Genres</option>
                  <option>Action</option>
                  <option>Drama</option>
                  <option>Sci-Fi</option>
                  <option>Comedy</option>
                </select>
                <select className='filter'>
                  <option>Latest</option>
                  <option>Popular</option>
                  <option>Top Rated</option>
                </select>
              </div>
            </div>

            <div className='movies-grid'>
              {movies.map((movie) => (
                <div key={movie.id} className='movie-card'>
                  <div className='movie-card__image'>
                    <img src={movie.image} alt={movie.title} />
                    <div className='movie-card__overlay'>
                      <button className='play-btn'>
                        <FaPlay /> Play
                      </button>
                    </div>
                  </div>
                  <div className='movie-card__info'>
                    <h3>{movie.title}</h3>
                    <div className='movie-card__meta'>
                      <span className='rating'>
                        <FaStar className='star' /> {movie.rating}
                      </span>
                      <span className='genre'>{movie.genre}</span>
                    </div>
                    <div className='movie-card__actions'>
                      <button className='add-favorite'>
                        <FaHeart />
                      </button>
                      <span className='year'>{movie.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <RightSidebar />
    </div>
  )
}

export default Movie

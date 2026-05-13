import Header from '../components/Header'
import RightSidebar from '../components/RightSidebar'
import LeftSidebar from '../components/Leftsidebar'
import { FaPlay, FaStar, FaHeart } from 'react-icons/fa'

const Tv = () => {
  const tvShows = [
    {
      id: 1,
      title: 'Breaking Bad',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 9.5,
      genre: 'Drama',
      seasons: 5,
    },
    {
      id: 2,
      title: 'The Crown',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 8.6,
      genre: 'Drama',
      seasons: 5,
    },
    {
      id: 3,
      title: 'Stranger Things',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 8.7,
      genre: 'Sci-Fi',
      seasons: 4,
    },
    {
      id: 4,
      title: 'The Office',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 9.0,
      genre: 'Comedy',
      seasons: 9,
    },
    {
      id: 5,
      title: 'Game of Thrones',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 9.2,
      genre: 'Drama',
      seasons: 8,
    },
    {
      id: 6,
      title: 'The Mandalorian',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 8.7,
      genre: 'Sci-Fi',
      seasons: 3,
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
              <h1>TV Shows</h1>
              <div className='section__filters'>
                <select className='filter'>
                  <option>All Genres</option>
                  <option>Drama</option>
                  <option>Comedy</option>
                  <option>Sci-Fi</option>
                  <option>Thriller</option>
                </select>
                <select className='filter'>
                  <option>Latest</option>
                  <option>Popular</option>
                  <option>Top Rated</option>
                </select>
              </div>
            </div>

            <div className='tv-grid'>
              {tvShows.map((show) => (
                <div key={show.id} className='tv-card'>
                  <div className='tv-card__image'>
                    <img src={show.image} alt={show.title} />
                    <div className='tv-card__overlay'>
                      <button className='play-btn'>
                        <FaPlay /> Play
                      </button>
                    </div>
                  </div>
                  <div className='tv-card__info'>
                    <h3>{show.title}</h3>
                    <div className='tv-card__meta'>
                      <span className='rating'>
                        <FaStar className='star' /> {show.rating}
                      </span>
                      <span className='genre'>{show.genre}</span>
                    </div>
                    <div className='tv-card__actions'>
                      <button className='add-favorite'>
                        <FaHeart />
                      </button>
                      <span className='seasons'>{show.seasons} Seasons</span>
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

export default Tv

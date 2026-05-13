
import { FaPlay, FaCalendarAlt, FaEye } from 'react-icons/fa'

const Leftsidebar = () => {
  const upcomingMovies = [
    {
      id: 1,
      title: 'Dune: Part Two',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      genre: 'Sci-Fi',
      releaseDate: 'Mar 1, 2024'
    },
    {
      id: 2,
      title: 'Avatar 3',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      genre: 'Action',
      releaseDate: 'Dec 20, 2025'
    },
    {
      id: 3,
      title: 'The Batman 2',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      genre: 'Action',
      releaseDate: 'Oct 3, 2025'
    },
    {
      id: 4,
      title: 'Spider-Man: Beyond',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      genre: 'Animation',
      releaseDate: 'Mar 29, 2024'
    },
    {
      id: 5,
      title: 'Guardians Vol. 4',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      genre: 'Sci-Fi',
      releaseDate: 'May 5, 2024'
    }
  ]

  return (
    <div className='left-sidebar'>
      <div className='sidebar-header'>
        <h3>Upcoming Movies</h3>
        <button className='sidebar-close'>
          <span>×</span>
        </button>
      </div>

      <div className='upcoming-movies'>
        {upcomingMovies.map((movie) => (
          <div key={movie.id} className='movie-item'>
            <div className='movie-poster'>
              <img src={movie.image} alt={movie.title} />
              <div className='movie-overlay'>
                <button className='trailer-btn'>
                  <FaPlay />
                </button>
              </div>
            </div>

            <div className='movie-details'>
              <h4 className='movie-title'>{movie.title}</h4>
              <div className='movie-meta'>
                <span className='genre-tag'>{movie.genre}</span>
                <div className='release-info'>
                  <FaCalendarAlt className='calendar-icon' />
                  <span className='release-date'>{movie.releaseDate}</span>
                </div>
              </div>
              <div className='movie-actions'>
                <button className='remind-btn'>
                  <FaEye />
                  Remind Me
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className='sidebar-footer'>
        <button className='view-more-btn'>
          View All Upcoming
        </button>
      </div>
    </div>
  )
}

export default Leftsidebar


import { FaMapMarkerAlt, FaBirthdayCake, FaStar, FaPlus } from 'react-icons/fa'

const RightSidebar = () => {
  const celebrities = [
    {
      id: 1,
      name: 'Tom Cruise',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      profession: 'Actor',
      genre: 'Action',
      location: 'Los Angeles, CA',
      birthDate: 'July 3, 1962',
      bio: 'Legendary actor known for Mission Impossible series',
      rating: 9.2
    },
    {
      id: 2,
      name: 'Scarlett Johansson',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      profession: 'Actress',
      genre: 'Drama',
      location: 'New York, NY',
      birthDate: 'Nov 22, 1984',
      bio: 'Award-winning actress and Marvel star',
      rating: 8.9
    },
    {
      id: 3,
      name: 'Denzel Washington',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      profession: 'Actor',
      genre: 'Drama',
      location: 'Los Angeles, CA',
      birthDate: 'Dec 28, 1954',
      bio: 'Two-time Oscar winner and acting legend',
      rating: 9.5
    },
    {
      id: 4,
      name: 'Emma Stone',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      profession: 'Actress',
      genre: 'Comedy',
      location: 'Los Angeles, CA',
      birthDate: 'Nov 6, 1988',
      bio: 'Oscar-winning actress and musical star',
      rating: 8.7
    },
    {
      id: 5,
      name: 'Ryan Gosling',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      profession: 'Actor',
      genre: 'Drama',
      location: 'Los Angeles, CA',
      birthDate: 'Nov 12, 1980',
      bio: 'Award-winning actor and musician',
      rating: 8.8
    }
  ]

  return (
    <div className='right-sidebar'>
      <div className='sidebar-header'>
        <h3>Popular Celebrities</h3>
        <button className='sidebar-close'>
          <span>×</span>
        </button>
      </div>

      <div className='celebrities-list'>
        {celebrities.map((celebrity) => (
          <div key={celebrity.id} className='celebrity-item'>
            <div className='celebrity-avatar'>
              <img src={celebrity.image} alt={celebrity.name} />
              <div className='celebrity-rating'>
                <FaStar className='star-icon' />
                <span>{celebrity.rating}</span>
              </div>
            </div>

            <div className='celebrity-details'>
              <h4 className='celebrity-name'>{celebrity.name}</h4>
              <div className='celebrity-meta'>
                <span className='profession-tag'>{celebrity.profession}</span>
                <span className='genre-tag'>{celebrity.genre}</span>
              </div>
              <div className='celebrity-info'>
                <div className='info-item'>
                  <FaMapMarkerAlt className='info-icon' />
                  <span>{celebrity.location}</span>
                </div>
                <div className='info-item'>
                  <FaBirthdayCake className='info-icon' />
                  <span>{celebrity.birthDate}</span>
                </div>
              </div>
              <p className='celebrity-bio'>{celebrity.bio}</p>
              <div className='celebrity-actions'>
                <button className='follow-btn'>
                  <FaPlus />
                  Follow
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className='sidebar-footer'>
        <button className='view-more-btn'>
          View All Celebrities
        </button>
      </div>
    </div>
  )
}

export default RightSidebar

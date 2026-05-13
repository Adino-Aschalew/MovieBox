import {Link} from 'react-router'
import {FaUser,FaSearch} from 'react-icons/fa'
const Header = () => {
  return (
    <div className='header'>
      <div className='header_tabs'>
        <Link to='/'>Home</Link>
        <Link to='/movies'>Movies</Link>
        <Link to='/series'>TV Shows</Link>
      </div>
      <div className='header_search'>
        <input type='text' placeholder='Search for movies, TV shows, actors, and more...'/>
      </div>
      <div className='profile'>
        <FaUser />
        <FaSearch />
      </div>
    </div>
  )
}
export default Header

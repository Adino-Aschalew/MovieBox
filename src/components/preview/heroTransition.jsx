import { MdOutlineMovie } from "react-icons/md";const heroTransition = () => {
  const items = [
    { title: 'Drogon', genre: 'Action', year: '2026' },
    { title: 'Elysium', genre: 'Sci-Fi', year: '2025' },
    { title: 'Black Reef', genre: 'Thriller', year: '2024' },
    { title: 'Nightfall', genre: 'Advent', year: '2024' },
    { title: 'Solar Drift', genre: 'Mystery', year: '2025' },
    { title: 'Neon Rush', genre: 'Action', year: '2024' },
  ]

  return (
    <div className='hero-transition'>
      <div className='Navigation_box'>
        {items.map((item, index) => (
          <div key={index} className='content__box'>
            <img
              src='https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
              alt={item.title}
            />
            <div className='content__box--text'>
              <p className='Movie_Name'>{item.title}</p>
              <div className='Movie_Description'>
                <span className='Video_Icon'><MdOutlineMovie /></span>|
                <span className='Movie_Genre'>{item.genre}</span>|
                <span className='Realse_Date'>{item.year}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default heroTransition

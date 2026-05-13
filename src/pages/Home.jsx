import Hero from '../components/preview/Hero'
import Header from '../components/Header'
import RightSidebar from '../components/RightSidebar'
import LeftSidebar from '../components/Leftsidebar'
import List from '../components/preview/List'

const Home = () => {
  return (
    <div className='page'>
      <LeftSidebar />
      <div className='page__main'>
        <Header />
        <div className='page__content'>
          <Hero />
          <List />
        </div>
      </div>
      <RightSidebar />
    </div>
  )
}

export default Home

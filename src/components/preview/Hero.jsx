import HeroTransition from './heroTransition'
const Hero = () => {
  return (
    <div className='hero'>
      <div className='hero_content'>
       <div className='hero_content_box'>
            <img src='https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' alt='Background_Image' />
            <div className='Realses'>
                <HeroTransition />
            </div>
       </div>
      </div>
    </div>
  )
}

export default Hero

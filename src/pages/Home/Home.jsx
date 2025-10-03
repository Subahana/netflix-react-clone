import './Home.css'
import Navbar from '../../components/Navbar/Navbar.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import hero_banner from '../../assets/hero_banner.jpg'
import hero_title from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import TitleCard from '../../components/TitleCard/TitleCard'

function Home() {
  return (
    <div className='home'>
        <Navbar/>
        <div className="hero">
          <img src={hero_banner} alt="" className='banner-img'/>
          <div className="hero-caption">
            <img src={hero_title} alt="" className='caption-img'/>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic </p>
            <div className="hero-btns">
              <button className='btn'><img src={play_icon} alt="" />Play</button>
              <button className='btn dark-btn'><img src={info_icon} alt="" />More info</button>
            </div>
            <TitleCard/>
          </div>
        </div>
        <div className="more-cards">
            <TitleCard title={'Blockbuster Movie'} category={'now_playing'}/>
            <TitleCard title={'Trending On Netflix'} category={'top_rated'}/>
            <TitleCard title={'Series'} category={'upcoming'}/>
            <TitleCard title={'Picks for you'} category={'popular'}/>
        </div>
        <Footer/>
    </div>

  )
}


export default Home

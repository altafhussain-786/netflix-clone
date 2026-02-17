import React from 'react'
import './Home.css'
import Nvabar from '../../component/Navbar/Navbar'
import hero_banner from '../../assets/hero_banner.jpg'
import hero_title from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import TittleCard from '../../component/TittleCard/TittleCard'
import Footer from '../../component/Footer/Footer'
import { ToastContainer, toast } from 'react-toastify';


const Home = () => {
  return (
    <div className='home'>
      <Nvabar/>
      <div className="hero">
        <img src={hero_banner} alt="" className='banner-img' />
        <div className="hero_caption">
          <img src={hero_title} alt="" className='caption-img'/>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
            Sunt <br/>ipsam hic blanditiis in vel libero, quasi omnis</p>
            <div className="hero-btns">
              <button className='btn'><img src={play_icon} alt="" />Play</button>
              <button className='btn dark-btn'><img src={info_icon} alt="" />More Info</button>
            </div>
             <TittleCard/>
        </div>
       
      </div>
      <div className="more-card">
        <TittleCard title={"Blockbuster Movies"} category={"upcoming"}/>
       <TittleCard title={"Only on Netflix"} category={"top_rated"}/>
       <TittleCard title={"Upcoming"} category={"now_playing"}/>
       <TittleCard title={"Top Piec for you"} category={"popular"}/>
       </div>
       <Footer/>
    </div>
  )
}

export default Home

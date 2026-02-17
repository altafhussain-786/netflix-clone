import React, { useEffect, useState } from 'react'
import './Player.css'
import  back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'
const Player = () => {
  const {id} = useParams();
  const Navigate = useNavigate();
const [apiData, setApiData] = useState({
  name:"",
  key:"",
  published_at:"",
  typeof:""
});

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxODY3NjkwNjY3OTQzMDNhMzg3NzVlYzYzZTIzNmUxNCIsIm5iZiI6MTc1MTk5NTE2NS4zNjQsInN1YiI6IjY4NmQ1MzFkZGYxMWRmNjVmYTU0MDljZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.O3X5kodgmeLCh0xZqIPpKMa9ZwROZ3GVptJOtUDY6IE'
  }
};
useEffect(()=>{

fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));
})

  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="" onClick={()=>{
        Navigate(-2);
      }} />
      <iframe   width='90%' height='90%'
      title='trailar' frameBorder='0' allowFullScreen src={`https://www.youtube.com/embed/${apiData.key}`}
      ></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.Type}</p>
      </div>
    </div>
  )
}

export default Player

import React, { useEffect, useRef, useState } from 'react'
import './TittleCard.css'
import Card_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom';


const TittleCard = ({title, category}) => {

  const [apiData, setApiData] = useState([]);
  const cardRef = useRef();

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxODY3NjkwNjY3OTQzMDNhMzg3NzVlYzYzZTIzNmUxNCIsIm5iZiI6MTc1MTk5NTE2NS4zNjQsInN1YiI6IjY4NmQ1MzFkZGYxMWRmNjVmYTU0MDljZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.O3X5kodgmeLCh0xZqIPpKMa9ZwROZ3GVptJOtUDY6IE'
  }
};



const handleWheel =(event)=>{
event.preventDefualt();
cardRef.current.scrollLift += event.deltaY;
}
useEffect(()=>{

  fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err))

cardRef.current.addEventListener('wheel', handleWheel);
},[]);

  return (
    <div className='tittle-card'>
      <h2> {title?title:"Popular on Netflex"}</h2>
      <div className="card-list" ref={cardRef}>
        {apiData.map((card, index) =>{
          return <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>
      
    </div>
  )
}

export default TittleCard

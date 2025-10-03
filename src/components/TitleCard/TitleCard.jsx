import { useEffect, useRef, useState } from 'react'
import './TitleCard.css'
import { Link } from 'react-router-dom';

function TitleCard({title,category}) {
  const [apiData,setApiData] = useState([])
  const cardsRef = useRef();

  const handleWheel = (event) =>{
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  }
  useEffect(() =>{
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3NzcyMTQwNTY3YzAyYjBhOWVkOTFmMzA2YmM4ZTgxZiIsIm5iZiI6MTc1NzYxMzMxMS44OCwic3ViIjoiNjhjMzBjZmYyYWMyZjU2MzVmMWJkYzg5Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.embiLvLDDaXgmded3-iA661Dm5uHScmys0PetgNXIQU'
      }
    };
    fetch(`https://api.themoviedb.org/3/movie/${category?category:"popular"}?language=en-US&page=1`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results))
    .catch(err => console.error(err));

    cardsRef.current.addEventListener('wheel',handleWheel);
    },[category])
  return (
    <div className='title-card'>
      <h2>{title ?title :'Popular on Netflix' }</h2>
      <div className="card-list" ref ={cardsRef}>
        {apiData.map((card,index)=>{
          console.log(card)
          return <Link  to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>
    </div>
  )
}

export default TitleCard

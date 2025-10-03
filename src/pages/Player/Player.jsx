import { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'
function Player() {
  const {id} =useParams();
  const navigate = useNavigate();
  const[apiData,setApiData] = useState({
    name:"",
    key:"",
    published_at: "",
    typeof: ""
  })

  useEffect(()=>{
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3NzcyMTQwNTY3YzAyYjBhOWVkOTFmMzA2YmM4ZTgxZiIsIm5iZiI6MTc1NzYxMzMxMS44OCwic3ViIjoiNjhjMzBjZmYyYWMyZjU2MzVmMWJkYzg5Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.embiLvLDDaXgmded3-iA661Dm5uHScmys0PetgNXIQU'
      }
    };
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results[0]))
    .catch(err => console.error(err));
  },[id])

  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="" onClick={() =>{navigate(-1)}} />
      <iframe width='90%' height='90%' 
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title='trailer'
        frameBorder='0' allowFullScreen></iframe>
        <div className="player-info">
          <p>{apiData.published_at.slice(0,10)}</p>
          <p>{apiData.name}</p>
          <p>{apiData.type}</p>
        </div>
    </div>
  )
}

export default Player

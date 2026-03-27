import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import {Link} from 'react-router-dom'


const TitleCards = ({ title, category }) => {

  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef()


  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNzg2YjEwOTQ3ZjNhNmYzMGY2NmRkYjE3MzZkMDI2ZSIsIm5iZiI6MTc3NDAyNTE0OC4zMDksInN1YiI6IjY5YmQ3OWJjMzJkODIxZmFlNTVmYjc1NCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.UkuD5O9IkbBcp44XQwW7QODd57ot_5dhB-DHBgNd7ZM'
    }
  };

  const handleWheel = (event) => {
    event.preventDefault()
    cardsRef.current.scrollLeft += event.deltaY
  }

  useEffect(() => {

  fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}`, options)
  .then(res => res.json())
  .then(res => {console.log(res); setApiData(res.results)})
  .catch(err => console.error(err));

    cardsRef.current.addEventListener('wheel', handleWheel)
  }, [category])

  return (
    <div className='title-cards'>
      <h2>{title ? title : "Popular on Netlix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {
          apiData.map((card, index) => {
            return <Link to={`/player/${card.id}`} className="card" key={index}>
              <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="" />
              <p>{card.original_title}</p>
            </Link>
          })
        }
      </div>
    </div>
  )
}

export default TitleCards
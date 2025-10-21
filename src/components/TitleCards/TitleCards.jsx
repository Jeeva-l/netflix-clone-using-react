import React, { useEffect, useRef, useState } from 'react';
import './TitleCards.css'

import { Link } from 'react-router-dom';




const TitleCards = ({title,category}) => {

  const [apiData,setApiData]=useState([])
  const cardsRef = useRef(null);

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlNjc1YTBkMGYzNmQwMjgxOGQxMjc3YWE3NDAxOGI4NiIsIm5iZiI6MTc2MDYwMDc3Mi4yOTc5OTk5LCJzdWIiOiI2OGYwYTJjNDczOGQ0OWYyMWJjNzdhZjAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.-3R2RsvGi1Hj6sD2GADY_tjfuo81pNMKS4lLbMiuCKA'
  }
};



  const handleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  };

  useEffect(() => {

      fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results))
      .catch(err => console.error(err));

    const cardsContainer = cardsRef.current;
    if (cardsContainer) {
      
      cardsContainer.addEventListener('wheel', handleWheel, { passive: false });
    }

    
    return () => {
      if (cardsContainer) {
        cardsContainer.removeEventListener('wheel', handleWheel);
      }
    };
  }, []);

  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => (
          <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt={card.name} />
            <p>{card.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;

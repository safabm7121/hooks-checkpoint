import React from 'react'
import MovieCard from './movieCard';


const MovieList = ({ moviesData, filterTitle, filterRate }) => {
// console.log(moviesData);
// console.log(filterTitle);
// console.log(filterRate);

  return (
    <div className="container d-flex justify-content-center flex-wrap gap-4 mt-4">
      {moviesData
        .filter((movie) =>
          {const titleMatch = filterTitle
            ? movie.title.
            toUpperCase().
            includes(filterTitle.
              toUpperCase())
            : true;
          const rateMatch = filterRate ? movie.rate === filterRate : true;
          return titleMatch && rateMatch;   
        })
        .map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}
    </div>
  );
};


export default MovieList
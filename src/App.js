import React, { useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import NavBar from './Components/NavBar';
import { moviesData } from './Data';
import MovieList from './Components/MovieList';
import AddMovie from './Components/AddMovie';
import FilterMovie from './Components/FilterMovie';

const App = () => {
  const [filterRate, setFilterRate] = useState(0);
  const [filterTitle, setFilterTitle] = useState("");
  const [movies, setMovies] = useState(moviesData);
  const add = (newMovie) => {
    setMovies([newMovie,...movies]);
  }
  const resetFilter = () => {
    setFilterTitle("");
    setFilterRate(0);

  }
  // console.log(movies);
  return (
    <div>
      {/* Navbar */}
      <NavBar />
      <FilterMovie
        setFilterTitle={setFilterTitle}
        setFilterRate={setFilterRate}
        filterRate={filterRate}
        resetFilter={resetFilter}
        filterTitle={filterTitle}
      />
      <AddMovie add={add} />
      <MovieList
        moviesData={moviesData}
        filterTitle={filterTitle}
        filterRate={filterRate}
      />
    </div>
  );
}

export default App 
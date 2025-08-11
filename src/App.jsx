import { useState } from 'react'
import './App.css'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import WeatherApp from './WeatherApp';


function App() {
  function handle() {
    console.log("The Button is Clicked")
    alert("Clicked");
  }
  return (
    <>
    <WeatherApp/>
    </>
  )
}

export default App

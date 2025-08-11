import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"
export default function WeatherApp() {
    const [weatherInfo,setWeatherInfo]=useState({
        "name":"Delhi",
        "temp": 310.2,
        "feelsLike": 312.94,
        "humidity": 36,
        "weather": "clear sky"
    })
    let updateWeatherInfo =(result)=>{
        setWeatherInfo(result);
    }
    return (
        <div>
            <h2>
                Todays Weather By Anshuman 
            </h2>
            <SearchBox updateWeatherInfo={updateWeatherInfo}/>
            <InfoBox info ={weatherInfo}/>
        </div>
    )
}
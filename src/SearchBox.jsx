import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import { useState } from 'react';
export default function SearchBox({ updateWeatherInfo }) {
    let [city, setCity] = useState("");
    let[error,setError]=useState(false);

    const API_URl = "https://api.openweathermap.org/data/2.5/weather"
    const API_KEY = "edf5e77f859c2032b12eacea66f49eed"

    let call = async () => {
    
    try {
        let response = await fetch(`${API_URl}?q=${city}&appid=${API_KEY}`)
        let jsonResponse = await response.json();
        console.log(jsonResponse);
        let result = {
            name: jsonResponse.name,
            feelsLike: jsonResponse.main.feels_like,
            temp: jsonResponse.main.temp,
            humidity: jsonResponse.main.humidity,
            weather: jsonResponse.weather[0].description
        }
        console.log(result);
        return result;
    } catch (err) {
        throw err;
    }
}

    let handleChange = (evt) => {
        setCity(evt.target.value)
    }
    let handleSubmit = async (evt) => {
        try{
            evt.preventDefault();
        console.log(city);
        let newInfo = await call();
        updateWeatherInfo(newInfo)
        setCity("");
        setError(false);
        }
        catch(err){
            setError(true);
        }
    }
    return (
        <>
            <h3>Select Your City </h3>
            <form onSubmit={handleSubmit}>
                <TextField id="city" style={{color:"white"}} required label="City" variant="standard" value={city} onChange={handleChange} />
                &nbsp;&nbsp;&nbsp;<br /><br />
                <Button variant='contained' type="submit" endIcon={<SendIcon />} >Submit </Button>
                {error&&<p style={{color:"red"}}>No Such Place Exists !</p>}
            </form>
        </>
    )
}
import { cache, useState } from "react"
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';

/*  app
     |
     weatherapp
     /   \
 searchbox infobox(display)
 */
 
export default function searchBox({updateinfo}) {
     let [forminfo , setforminfo] = useState("");
     let [err , seterr] = useState(false);
     const API_key = "51c0a558c6c6066da437b5fe2f5d5365";
    const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${forminfo}&appid=${API_key}&units=metric`;
    let getWeather = async () =>{
     try {
       let respose =   await fetch(API_URL);
      let jsonresponse = await respose.json();
      let result ={
        temp : jsonresponse.main.temp,
        tempmin : jsonresponse.main.temp_min,
        tempmax : jsonresponse.main.temp_max,
        humidity : jsonresponse.main.humidity,
        feels_like : jsonresponse.main.feels_like,
        weather : jsonresponse.weather[0].description,
        lon : jsonresponse.coord.lon,
        lat : jsonresponse.coord.lat,
        city : forminfo,
        
      }
      fetchAirQuality(result.lat , result.lon);
      return result;
     }catch(err){
         seterr(true);
     }
    }
    async function fetchAirQuality(lat , lon){
    try {
       const res = await fetch(
            `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_key}`
      );
       let jsonresponsepol = await res.json();
       let resultl = {
        Aqi : jsonresponsepol.list[0].main.aqi
       }
       console.log(resultl);
       return resultl;
    }catch(err){
       seterr(true);
    }
    }
    let handlechange =(event) =>{
          setforminfo(event.target.value);
    }
    let handleSubmit = async(event) =>{
      try {
          event.preventDefault();
       console.log(forminfo);
        setforminfo("");
       let newinfo =  await getWeather();
       let popinfo = await fetchAirQuality();
        updateinfo(newinfo);
      }catch(err){
         seterr(true);
      }
    }
    return(
        <div>
            <form onSubmit={handleSubmit}>
                 <h3>search for the weather of your city </h3>
              <TextField id="city" label="city name" variant="outlined" required value={forminfo} onChange={handlechange}  />
              <br></br> <br></br>
               <Button variant="contained" endIcon={<SendIcon />} type="submit">
               Send
               </Button>
               {err && <p>place not found</p>}
            </form>
          
        </div>
    )
}
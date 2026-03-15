import { use, useState } from 'react'
import  SearchBox from './citynameform.jsx'
import Infobox from './infobox.jsx'
export default function  Weathers() {
    let [weatherinfo , setweatherinfo] = useState({
      city : "Delhi",
      feels_like : 23.42 ,
      humidity : 35,
      temp : 24.05,
      tempmax : 24.05,
      tempmin : 24.05,
      weather : "haze",
    });
    let updateinfo = (newinfo) =>{
        setweatherinfo(newinfo);
    }
    return(
        <div>
            <h2>Weather app by isha </h2>
            <SearchBox updateinfo={updateinfo}/> 
            <br></br>
            <Infobox info={weatherinfo}/>
        </div>
    )
}
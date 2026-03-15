import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
export default function Infobox({info}) {
    const RAIN_URL = "https://wallpapercave.com/wp/wp10154416.jpg";
    const COLD_URL = "https://tse4.mm.bing.net/th/id/OIP.j-M1bHKrAn6RGpG3QEMZ8wHaE7?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3";
    const HOTE_URL = "https://media.istockphoto.com/id/1164330367/vector/hot-summer.jpg?b=1&s=170667a&w=0&k=20&c=pD8AR8ZVbvgBirXk2J-UA0M5l5plUeDoTWMmIVeZGAc=";
    return(
        <div className="InfoBox">
              <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>80 ? RAIN_URL : info.temp>15 ? HOTE_URL: COLD_URL }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city} {info.humidity>80?<ThunderstormIcon/>:info.temp>15?<SunnyIcon/>:<AcUnitIcon/>}
        </Typography>
        <Typography variant="body2"  color="text.secondary"component={"span"} >
            <div> Weather = {info.weather} and feels like{info.feels_like}&deg;C</div> 
          <div>Temperatur = {info.temp}&deg;C</div>
          <div>Temp Min = {info.tempmin}&deg;C</div> 
          <div>Temp Max = {info.tempmax}&deg;C</div>
          <div> humidity = {info.humidity}</div>
          </Typography>
      </CardContent>
       </Card>
        </div>
    )
}
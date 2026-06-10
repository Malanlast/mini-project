import "./InfoBox.css";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import LightModeIcon from '@mui/icons-material/LightMode';
import AcUnitIcon from '@mui/icons-material/AcUnit';

export default function InfoBox({info}){
let INIT_URL= import.meta.env.VITE_Weather_INIT_URL;
console.log(INIT_URL);
let COLD_URL=import.meta.env.VITE_Weather_COLD_URL;
let HOT_URL=import.meta.env.VITE_Weather_HOT_URL;
let RAIN_URL=import.meta.env.VITE_Weather_RAIN_URL;
return(
	<div className="InfoBox">
		<div className="cardContainer">
	  <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
			info.humidity>80?RAIN_URL:info.temp>20?HOT_URL:COLD_URL
		}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.name}{info.humidity>80?<ThunderstormIcon />:info.temp>20?<LightModeIcon />:<AcUnitIcon />}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component="span">
        <div>
			<p>Temperature = {info.temp}&deg;C</p>
			<p>Max Temp = {info.tempMax}&deg;C</p>
			<p>Min Temp = {info.tempMin}&deg;C</p>
			<p>Humidity = {info.humidity}</p>
			<p>
				The weather can be describe as <b><i>{info.weather}</i></b> and feels {info.feelsLike}&deg;C
			</p>
		</div>
        </Typography>
      </CardContent>
    </Card>
	</div>
	</div>
)

}
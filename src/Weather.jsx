import InfoBox from "./InfoBox.jsx";
import SearchBox from "./SearchBox.jsx";
import {useState} from 'react';
export default function Weather(){
	const [weatherInfo,setWeatherInfo]=useState(
		{
	name:"Chennai",
	feelsLike:21,
	temp:25,
	tempMin:25.68,
	tempMax:26,
	humidity:45.5,
	weather:"haze",
    }
	);
	let updateInfo=(newInfo)=>{
		setWeatherInfo(newInfo);
		console.log(newInfo);
	};
	return(
		<div style={{textAlign:"center"}}>
		   <h2>Weather App</h2>
		   <SearchBox updateInfo={updateInfo}/>
		   <InfoBox info={weatherInfo}/>
		</div>
	)
}
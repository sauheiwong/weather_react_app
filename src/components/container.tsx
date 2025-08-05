import { useState } from 'react';

import ForecastComponents from './forecast';

import './container.css'

type propType = {
    location: object,
    current: object,
    forecast: object,
    isLoading: boolean,
}

function Container(prop: propType){

    const [isCelsius, setIsCelsius] = useState(true)
    const [isMile, setIsMile] = useState(true)

    const changeTUnit = () => setIsCelsius(!isCelsius);
    const changeWindUnit = () => setIsMile(!isMile);
    



    return (
        <>
            <div className="container">
                <div className="weather-container">
                    {
                    prop.isLoading ? <h2>Loading...</h2> :
                        <>
                            <div className="location-container">
                                <h2>{prop.location.name}, {prop.location.region ? prop.location.region + " ," : ""} {prop.location.country}</h2>
                            </div>
                            <div className="now-weather-container">
                                <div>
                                    <img src={prop.current.condition.icon} alt='icon' className='icon'></img>
                                </div>
                                <div>
                                    <p className="temperture-container" onClick={changeTUnit}>Temperture: {isCelsius ? prop.current.temp_c + "°C" : prop.current.temp_f + "°F"}</p>
                                    <p>Humidity: {prop.current.humidity}%</p>
                                </div>
                                <div>
                                    <p className="wind-container" onClick={changeWindUnit}>Wind Speed: {isMile ? prop.current.wind_mph + " mph" : prop.current.wind_kph + " kph"} </p>  
                                    <p className="temperture-container" onClick={changeTUnit}>Feel Like: {isCelsius ? prop.current.feelslike_c + "°C" : prop.current.feelslike_f + "°F"}</p>
                                </div>
                            </div>
                            <div className="forecast-container">
                                {
                                    prop.forecast.forecastday.map((forecast, index) => (
                                        <ForecastComponents 
                                        key={index} 
                                        data={forecast} 
                                        index={index} 
                                        isCelsius={isCelsius} 
                                        changeTUnit={changeTUnit} />
                                    ))
                                }
                            </div>
                        </>
                    }
                </div>
            </div>
        </>
    )
}

export default Container;
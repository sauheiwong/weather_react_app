import { useState } from 'react';

import ForecastComponents from './forecast';

import './container.css'

type propType = {
    location: object,
    current: object,
    forecast: object,
}

function Container(prop: propType){

    const [isCelsius, setisCelsius] = useState(true)


    return (
        <>
            <div className="container">
                <div className="weather-container">
                    <div className="location-container">
                        <h2>{prop.location.name}, {prop.location.region}, {prop.location.country}</h2>
                    </div>
                    <div className="now-weather-container" onClick={() => setisCelsius(!isCelsius)}>
                        <img src={prop.current.condition.icon} alt='icon'></img>
                        <p className="temperture-container">Temperture: {isCelsius ? prop.current.temp_c + "°C" : prop.current.temp_f + "°F"}</p>
                        <p>Humidity: {prop.current.humidity}%</p>
                        <hr></hr>
                        <p className="temperture-container">Feel Like: {isCelsius ? prop.current.feelslike_c + "°C" : prop.current.feelslike_f + "°F"}</p>
                    </div>
                    <div className="forest-container">
                        {
                            prop.forecast.forecastday.map((forecast, index) => (
                                <ForecastComponents key={index} data={forecast} index={index} />
                            ))
                        }
                        {
                            console.log(prop.forecast.forecastday.length)
                        }
                    </div>
                </div>
            </div>
        </>
    )
}

export default Container;
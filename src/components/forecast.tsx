function ForecastComponents(prop){

    const dayDiffObj = {
        0: "Today",
        1: "Tommorrow"
    }

    return (
        <>
            <div>
                <h3>{dayDiffObj[`${prop.index}`] || `${prop.index} days`}</h3>
                <hr></hr>
                <p 
                onClick={prop.changeTUnit} 
                className="temperture-container"
                >Maximum Temperature: {prop.isCelsius ? prop.data.day.maxtemp_c + "°C" : prop.data.day.maxtemp_f + "°F"}
                </p>
                <p 
                onClick={prop.changeTUnit} 
                className="temperture-container"
                >Minimum Temperature: {prop.isCelsius ? prop.data.day.mintemp_c + "°C" : prop.data.day.mintemp_f + "°F"}
                </p>
                <img src={prop.data.day.condition.icon} alt='icon'></img>
                <hr></hr>
            </div>
        </>
    )
}

export default ForecastComponents
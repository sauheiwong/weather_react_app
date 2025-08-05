
function Suggestions(prop) {

    return (
        <div className="suggestion-container">
            {prop.suggestions.slice(0,5).map((city, index) => (
                <div key={index} onClick={() => prop.setSelectedCity(city.city_name)}>{city.city_name}, {city.country}</div>
            ))}
        </div>
    )
}

export default Suggestions
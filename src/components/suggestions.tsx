
function Suggestions(prop) {

    return (
        <ul>
            {prop.suggestions.slice(0,5).map((city, index) => (
                <li key={index} onClick={() => prop.setSelectedCity(city.city_name)}>{city.city_name}, {city.country}</li>
            ))}
        </ul>
    )
}

export default Suggestions
import { cities } from './city';

const Search = (prop) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        prop.setQuery(value);

        if (value.length > 0) {
            const filteredCities = cities.filter(city =>
                city.city_name.toLowerCase().includes(value.toLowerCase())
            );
            prop.setSuggestions(filteredCities);
        } else {
            prop.setSuggestions([]);
        }
    };

    const handleKeyDown = (event) => {
        if (event.key === "Enter") {
            prop.setSelectedCity(event.target.value)
            console.log("selected city is: ", event.target.value);
        }
    }

    return (
        <div className='searchBar'>
            <input type="text" value={prop.query} onChange={handleChange} placeholder="Search for a city..." onKeyDown={handleKeyDown}/>
            <button onClick={() => prop.setSelectedCity(prop.query)}>Search</button>
        </div>
    );
};

export default Search;

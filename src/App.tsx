import { useEffect, useState } from 'react'

import Header from './components/header'
import Container from './components/container'

import sample from './response'


import './App.css'
import Suggestions from './components/suggestions'

function App() {
  const [selectedCity, setSelectedCity] = useState("vancouver");
  const [data, setData] = useState(sample);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<{ city_name: string; country: string }[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    async function getData() {
      setIsError(false);
            const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${import.meta.env.VITE_WEATHER_API_KEY}&q=${selectedCity}&days=5&aqi=no&alerts=no`);
      const newData = await response.json();
      if (newData.error) {
        setIsError(true);
        console.error("Error⚠️")
      }
      setData(newData);
      console.log(newData);
      setIsLoading(false);
      return newData;
    }
    setIsLoading(true);
    getData();
    setSuggestions([]);
    setQuery("");
  }, [selectedCity])

  return (
    <>
      <Header 
      icon={data.current?.condition?.icon} 
      query={query} 
      setQuery={setQuery} 
      suggestions={suggestions} 
      setSuggestions={setSuggestions}
      setSelectedCity={setSelectedCity}
      />
      <Suggestions 
      suggestions={suggestions} 
      setSelectedCity={setSelectedCity}
      />
      <div className="container">
        <div className="weather-container">
          <Container 
          location={data.location} 
          current={data.current} 
          forecast={data.forecast}
          error={data.error}
          isLoading={isLoading}
          isError={isError}
          />
        </div>
      </div>
    </>
  )
}

export default App

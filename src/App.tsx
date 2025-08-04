import { useState } from 'react'

import Header from './components/header'
import Container from './components/container'

import sample from './response'


import './App.css'

function App() {

  const [data, setData] = useState(sample);

  const [search, setSearch] = useState("");

  const changeSearch = (e) => setSearch(e.target.value);

  return (
    <>
      <Header icon={data.current.condition.icon} value={search} setValue={changeSearch}></Header>
      <Container location={data.location} current={data.current} forecast={data.forecast}></Container>
    </>
  )
}

export default App

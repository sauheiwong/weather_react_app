type propType = {
    icon: string,
    query: string,
    setQuery: void, 
    suggestions: string,
    setSuggestions: void,
    isLoading: boolean,
    setSelectedCity: void,
}

import Search from "./search";

function Header(prop: propType){

    return (
      <>
      <div className="header">
        <h1 >Weather APP</h1>
        <Search 
        query={prop.query}
        setQuery={prop.setQuery}
        suggestions={prop.suggestions}
        setSuggestions={prop.setSuggestions}
        setSelectedCity={prop.setSelectedCity}
        />
      </div>
      </>  
    )
}

export default Header;
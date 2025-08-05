type propType = {
    icon: string,
    query: string,
    setQuery: void, 
    suggestions: string,
    setSuggestions: void,
    isLoading: boolean,
}

import Search from "./search";

function Header(prop: propType){

    return (
      <>
      <div className="header">
        <h1 >Weather APP {prop.isLoading && <img src={prop.icon} alt="icon"></img> }</h1>
        <Search 
        query={prop.query}
        setQuery={prop.setQuery}
        suggestions={prop.suggestions}
        setSuggestions={prop.setSuggestions}
        />
      </div>
      </>  
    )
}

export default Header;
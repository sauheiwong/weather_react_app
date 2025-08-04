type propType = {
    icon: string,
    value: string,
    setValue: void,
}

function Header(prop: propType){

    return (
      <>
      <div className="header">
        <h1 >Weather APP <img src={prop.icon} alt="icon"></img></h1>
        <div className="searchBar">
            <input type="text" value={prop.value} onChange={prop.setValue} placeholder="Search"></input>
        </div>
      </div>
      </>  
    )
}

export default Header;
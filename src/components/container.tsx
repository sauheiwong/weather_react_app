import Detail from './detail';
import './container.css'

type propType = {
    location: object,
    current: object,
    forecast: object,
    error: any,
    isLoading: boolean,
    isError: boolean,
}

function Container(prop: propType){
    
    return (
        <>
            <div className="container">
                <div className="weather-container">
                    {
                    prop.isError ? <h2>Error: {prop.error?.error?.message || prop.error?.message}</h2> :
                        <>
                          <Detail
                          location={prop.location}
                          current={prop.current}
                          forecast={prop.forecast}
                          isLoading={prop.isLoading}
                          />  
                        </>
                    }
                </div>
            </div>
        </>
    )
}

export default Container;
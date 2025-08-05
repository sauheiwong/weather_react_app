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

    if (prop.isError) return (<h2>Error: {prop.error.message}</h2>)
    
    return (
        <>
            <Detail
            location={prop.location}
            current={prop.current}
            forecast={prop.forecast}
            isLoading={prop.isLoading}
            />  
        </>
    )
}

export default Container;
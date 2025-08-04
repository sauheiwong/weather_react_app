function ForecastComponents(prop){

    const dayDiffObj = {
        0: "Today",
        1: "Tommorrow"
    }

    return (
        <>
        <div>
            {dayDiffObj[`${prop.index}`] || `${prop.index} days`}
        </div>
        </>
    )
}

export default ForecastComponents
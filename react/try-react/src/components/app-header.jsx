const AppHeader = (props) =>{
    console.log(props);
    // const name = "旅梦开发团"
    const {name,theme} = props

    return (
        <div className="app-header">
            <h1 className="title">{name}{theme}</h1>
        </div>
    )
}

export default AppHeader
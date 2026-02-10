import "./Button.css"
function Button({type}) {
    let colorName;
    if (type === "Friend") {
        colorName = "green"
    } else if (type === "Teacher") {
        colorName = "blue"
    } else if (type === "Student") {
        colorName = "purple"
    }

    return (
        <button className="btn" style={{backgroundColor:colorName}}>{type}</button>
        
    )
}
export default Button
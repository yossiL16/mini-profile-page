import Button from "../button/Button";
import './Card.css'

function Card({ img, name, desc, type }) {

    return (
        <div className="card">
            <img className="image" src={img} alt="image" />
            <p>{name}</p>
            <p>{desc}</p>
            <Button type={type}></Button>
        </div>
    )
}

export default Card
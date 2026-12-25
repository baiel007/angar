import './card.css'
import angar1 from '../../assets/angar1.svg'

function Cart({ data }) {
    return (
        <div className='card'>
            <img src={data.img} alt="" />
            <h3>{data.name}</h3>
            <p> Адрес:{data.adress}</p>
            <p> Заказчик:{data.zakaz}</p>
            
        </div>
    )
}

export default Cart;
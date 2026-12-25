import './objec.css'
import { object } from '../../data';
import Cart from '../../companents/card/card';


function Objec() {
    return (
        <div className='Objec'>
            <h1>Выполненные работы</h1>
            <div className='cardPage'>
                {
                    object.map((item) => <Cart data={item} />)
                }
            </div>
        </div>
    )
}

export default Objec;
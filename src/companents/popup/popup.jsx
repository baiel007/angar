import './popup.css'
import x from '../../assets/x.svg'

function PopupPage({close}) {
    return (
        <div className='popupPage'>
            <div className='popup'>
                <h1>Отправьте заявку</h1>
                <img onClick={() => close(false)} src={x} alt="" />
                <p>Мы свяжемся с вами в течение дня и ответим на все вопросы!</p>   
                    <div className='input2'>
                        <input type="text" placeholder='Ваше имя' />
                        <input type="text" placeholder='+7 (___) ____ ___ ___' />
                        <input type="text" placeholder='Укажите ангар, который вас интересует или задайте вопрос' />                 
                </div>
                <p>Отправляя сообщение, я принимаю пользовательское соглашение и<br />
                    подтверждаю, что ознакомлен и согласен с политикой конфиденциальности<br />
                    данного сайта</p>
                <button>отправить</button>
            </div>
        </div>
    )
}

export default PopupPage;
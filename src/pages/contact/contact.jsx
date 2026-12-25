import './contact.css'
import contact from '../../assets/contact.svg'
import angar51 from '../../assets/angar51.svg'

function ContactPage() {
    return (
        <div className='contactPage'>
            <section className='contacty'>

                <div className='contacty1'>
                    <h1>Контакты</h1>
                    <div className='contacty2'>
                        <p>Телефон</p>
                        <p>8 (937) 544 54-44</p>
                        <p>E-mail</p>
                        <p>vlgangar2002@yandex.ru</p>
                    </div>

                </div>
            </section>

            <section className='contacty3'>
                <div>
                    <div className='cont1'>
                        <h3>Не нашли нужный вариант ангара?</h3>
                        <p>Заполните форму — наш менеджер свяжется с вами и предложит оптимальные<br /> решения под ваши задачи</p>
                    </div>

                    <div className='cont2'>
                        <div className='input'>
                            <input type="text" placeholder='Ваше имя*' />
                            <input type="text" placeholder='+7 (999) 000-00-00*' />
                        </div>
                        <p>Я соглашаюсь на обработку моих персональных данных<br /> в соответствии с Политикой конфиденциальности</p>
                        <button>оставить заявку</button>
                    </div>
                </div>

                <img src={angar51} alt="" />

            </section>

        </div>
    )
}

export default ContactPage;
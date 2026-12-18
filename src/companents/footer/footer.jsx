import './footer.css'
import footer from '../../assets/footer.png'
import logo from '../../assets/logo.svg'
import tele from '../../assets/tele.svg'
import wk from '../../assets/wk.svg'
import Phone from '../../assets/phone.svg'
import { NavLink } from 'react-router-dom'

function FooterPage() {
    return (
        <div className='FooterPage'>
            <footer className='footer'>
                <div className='footer-content'>
                    <h2>Ангар «под ключ» в 1 клик</h2>
                    <p>Мы строим бескаркасные ангары «под ключ»: грамотный расчет конструкции<br />
                        с учетом снеговых и ветровых нагрузок, производство металлоконструкций, доставка,<br />
                        подготовка основания, монтаж, устройство полов, утепление ППУ и ввод объекта<br />
                        в эксплуатацию.</p>
                    <p>Берем на себя все технические и организационные вопросы, чтобы вы получили<br />
                        надежный ангар, полностью готовый к эксплуатации.</p>
                    <div className='footer1'>
                        <p>любого размера</p>
                        <p>для любых задач хранения</p>
                        <p>для сезонной и круглогодичной эксплуатации</p>
                        <p>для сельхозпродукции и техники</p>
                        <p>для бизнеса и фермерских хозяйств</p>
                    </div>
                    <button className='footerBtn'>РАССЧИТАТЬ СТОИМОСТЬ АНГАРА</button>
                </div>
                <div className='footer-img'>
                    <img src={footer} alt="" />
                </div>
            </footer>

            <footer className='footer-bottom'>
                <div className='footer-left'>
                    <img src={logo} alt="" />
                </div>

                <div className='footer-right'>
                    <img src={tele} alt="" />
                    <img src={wk} alt="" />
                    <div className='number'>
                        <img src={Phone} alt="" />
                        <NavLink className='link'>8 (937) 544 54-44</NavLink>
                    </div>
                    <button>Заказать звонок</button>
                </div>
            </footer>
        </div>



    )
}

export default FooterPage;
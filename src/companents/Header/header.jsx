import './header.css'
import logo from '../../assets/logo.svg'
import phone from '../../assets/Phone.svg'
import tele from '../../assets/tele.svg'
import wath from '../../assets/wath.svg'
import wk from '../../assets/wk.svg'
import { NavLink, useNavigate } from 'react-router-dom';
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from 'react'
import { MdCancel } from "react-icons/md";


function Header() {

    const [modal, setModal] = useState(false)
    const [detail, setDetail] = useState(false)
    const navigate = useNavigate()

    function getPage(page) {
        setDetail(false)
        navigate(`${page}`)
    }

    return (
        <div className='header'>
            <img src={logo} alt="" />
            <div className='headerPage'>
                <NavLink to='/' className='link'>Главная</NavLink>
                {/* <NavLink className='link'>Услуги</NavLink> */}
                <div className='service-btn' onClick={() => setDetail(!detail)}>Услуги</div>
                {
                    detail && (
                        <div className='detail-header'>
                            <div onClick={() => getPage('/')} className='link2' to='/'>Главная</div>
                            <div onClick={() => getPage('/second')} className='link2' to='/second'>Хранения для зерна</div>
                            <div onClick={() => getPage('/third')} className='link2' to='/third'>Для хранения овощной продукции</div>
                            <div onClick={() => getPage('/four')} className='link2' to='/four'>Для хранения строительных материалов</div>
                            <div onClick={() => getPage('/five')} className='link2' to='/five'>Для хранения техники</div>
                            <div onClick={() => getPage('/six')} className='link2' to='/six'>Для содержания КРС</div>
                        </div>
                    )
                }
                <NavLink to='/Objec' className='link'>Объекты</NavLink>
                <NavLink className='link'>О нас</NavLink>
                <NavLink to='/contact' className='link'>Контакты</NavLink>
            </div >
            <div className='foto'>
                <img src={phone} alt="" />
                <img src={tele} alt="" />
                <img src={wath} alt="" />
                <img src={wk} alt="" />
            </div>
            <div className='mobile'>
                <img src={phone} alt="" />
                <GiHamburgerMenu onClick={() => setModal(true)} size={40} color='#2F90FF' />
                {
                    modal && (
                        <div className='modal'>
                            <MdCancel className='cancel' size={40} onClick={() => setModal(false)} />
                            <NavLink to='/' className='link2'>Главная</NavLink>
                            <NavLink to='/second' className='link2'>Хранения для зерна</NavLink>
                            <NavLink to='/third' className='link2'>Для хранения овощной продукции</NavLink>
                            <NavLink to='/four' className='link2'>Для хранения строительных материалов</NavLink>
                            <NavLink to='/five' className='link2'>Для хранения техники</NavLink>
                            <NavLink to='/six' className='link2'>Для содержания КРС</NavLink>
                            <NavLink className='link2'>Объекты</NavLink>
                            <NavLink className='link2'>О нас</NavLink>
                            <NavLink className='link2'>Контакты</NavLink>
                        </div>
                    )
                }
            </div>
        </div >
    )
}

export default Header;
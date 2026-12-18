import './header.css'
import logo from '../../assets/logo.svg'
import phone from '../../assets/phone.svg'
import tele from '../../assets/tele.svg'
import wath from '../../assets/wath.svg'
import wk from '../../assets/wk.svg'
import { NavLink } from 'react-router-dom';
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from 'react'
import { MdCancel } from "react-icons/md";


function Header() {

    const [modal, setModal] = useState(false)

    return (
        <div className='header'>
            <img src={logo} alt="" />
            <div className='headerPage'>
                <NavLink className='link'>Главная</NavLink>
                <NavLink className='link'>Услуги</NavLink>
                <NavLink className='link'>Объекты</NavLink>
                <NavLink className='link'>О нас</NavLink>
                <NavLink className='link'>Контакты</NavLink>
            </div>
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
                            <NavLink className='link2'>Главная</NavLink>
                            <NavLink className='link2'>Услуги</NavLink>
                            <NavLink className='link2'>Объекты</NavLink>
                            <NavLink className='link2'>О нас</NavLink>
                            <NavLink className='link2'>Контакты</NavLink>
                        </div>
                    )
                }
            </div>
        </div>
    )
}

export default Header;
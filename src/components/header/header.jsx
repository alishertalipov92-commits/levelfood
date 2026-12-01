import './header.css'
import { NavLink } from 'react-router-dom'
import logo from '../../img/logo.png'


function Header() {
    return (
        <header className='header'>
            <div className='desktop'>
                <img src={logo} alt="" />
                <div className='nav'>
                    <NavLink className='link'>О компании</NavLink>
                    <NavLink className='link'>Товары</NavLink>
                    <NavLink className='link'>Сертификаты</NavLink>
                </div>
                <div className='b-right'>
                    <NavLink className='link' to='/cart'>Корзина</NavLink>
                    <button>сделать заказ</button>
                </div>
            </div>

            <div className='mobile'>
                <img src={logo} alt="" />
            </div>

            
        </header>
    )
}

export default Header
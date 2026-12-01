import './cart-page.css'


function CartPage({ cart }) {
    return(
        <div className='cart-page'>
            <h2>{cart.lengh ? 'Корина' : 'Корхина шмуста'}</h2>
            {
                cart.map(item => (
                    <div className='cart-item'>
                        <img src={item.image} alt="" />
                        <h3>{item.name}</h3>
                        <p>{item.count} шт</p>
                        <p>{item.price * item.count}</p>
                        <button>Удалить нафиг</button>
                    </div>
                ))
            }
        </div>
    )
}

export default CartPage;
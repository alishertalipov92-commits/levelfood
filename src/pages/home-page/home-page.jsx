import { NavLink } from 'react-router-dom';
import './home-page.css'
import { product } from '../../data'
import Card from '../../components/card/card';
import block1 from '../../img/snimok.png'
import block2 from '../../img/levelfood.png'
import block3 from '../../img/image.png'
import block4 from '../../img/image6.png'



function HomePage() {
    return (
        <div>
            <div className='product'>
                <div className='product-title'>
                    <h2>Товары</h2>
                    <NavLink>Смотреть все</NavLink>
                </div>
                <div className='product-item'>
                    {
                        product.map((item) => <Card data={item} />)

                    }
                </div>
            </div>

            <div className='myso'>
                <div className='pckc'>
                    <h2>Ваше лучшее мясо - здесь!</h2>
                </div>

                <div className='component'>
                    <p>Level Food — это синоним премиального качества и <br />
                        широкого ассортимента мясной продукции. Мы гордимся <br />
                        тем, что предлагаем нашим клиентам только лучшее мясо,<br />
                        соответствующее высочайшим стандартам. Каждый продукт <br />
                        проходит строгий контроль качества, чтобы вы могли <br />
                        быть уверены в его свежести, вкусе и пользе.</p>
                    <img src={block1} alt="" />
                </div>
            </div>

            <div className='food'>
                <div className='level'>
                    <img src={block2} alt="" />
                    <p> Разнообразие продукции позволяет удовлетворить запросы <br />
                        даже самых взыскательных клиентов. Мы предлагаем как <br />
                        оптовые поставки для ресторанов и предприятий HoReCa, <br />
                        так и розничные заказы для частных клиентов. Благодаря<br />
                        собственному логистическому парку и складу в Казани, мы<br />
                        обеспечиваем быструю доставку и всегда поддерживаем <br />
                        оптимальный запас продукции. <br />

                        Level Food — это не просто поставщик мяса, это гарантия<br />
                        качества, свежести и высокого сервиса. Мы ценим каждого <br />
                        клиента и стремимся предложить лучшее, чтобы ваши блюда<br />
                        всегда были безупречными.</p>
                </div>
            </div>

            <div className='surot'>
                <img src={block3} alt="" />
            </div>


            <div className="block">
                <img src={block4} className="brbrpatapim" alt="" />
                <div className="overlay" />

                <div className="content">
                    <h2 className="teeext">Работаем на качество</h2>

                    <p className="text">
                        В нашей компании индивидуальный подход к каждому клиенту, что делает нашу <br />
                        компанию уникальной на рынке.
                    </p>

                    <p className="text">
                        Свой логистический парк автомобилей с холодильными  камерами позволяет <br />
                        быстро и  качественно доставить продукцию , с соблюдением всех условий <br />
                        хранения и транспортировки.
                    </p>

                    <p className="text">
                        Так же у нас есть свой склад в городе Казани, что даёт нам преимущество в <br />
                        плане наличия товара.
                    </p>

                </div>
            </div>

            

        </div>
    )
}

export default HomePage;
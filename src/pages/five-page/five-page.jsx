import './five-page.css'
import trak from '../../assets/trak.svg'
import li from '../../assets/li.svg'
import li1 from '../../assets/li1.svg'
import li2 from '../../assets/li2.svg'
import kom from '../../assets/kom.svg'
import marker from '../../assets/marker.png'
import one from '../../assets/one.png'
import two from '../../assets/two.png'
import three from '../../assets/three.png'
import four from '../../assets/four.png'
import six from '../../assets/six.png'
import test from '../../assets/test.png'
import test1 from '../../assets/test1.png'

function FivePage() {
    return (
        <div className='five-page'>
            <section className='five1'>
                <div className='five-content'>
                    <h1>Бескаркасные ангары<br />
                        для хранения техники</h1>
                    <p>Надежные ангары под ключ для сельхозтехники,<br />
                        спецтехники, грузового транспорта и оборудования.<br />
                        Проектирование и строительство с учетом нагрузок<br />
                        и интенсивной эксплуатации.</p>
                    <button>Подобрать ангар</button>
                </div>
            </section>

            <section className='grain-info'>
                <div className='info-top' >
                    <h4>Хранение техники требует надежной защиты от осадков,<br />
                        перепадов температуры и внешних воздействий.<br />
                        Бескаркасные ангары позволяют организовать просторное<br />
                        помещение без внутренних колонн, обеспечивая удобный<br />
                        заезд, маневрирование и размещение крупногабаритной<br />
                        техники.</h4>
                    <button>нужен АНГАР</button>
                </div>

                <div className='info-bottom'>
                    <img src={li} alt="" />
                    <img src={li1} alt="" />
                    <img src={li2} alt="" />
                </div>
            </section>

            <section className='vegetables'>
                <div className='vegetables-left'>
                    <h3>Для кого подходит</h3>
                    <div className='vegetables-right'>
                        <p>
                            <img src={marker} alt="" />
                            фермерские хозяйства
                        </p>
                        <p>
                            <img src={marker} alt="" />
                            агропредприятия
                        </p>
                        <p>
                            <img src={marker} alt="" />
                            дорожно-строительные компании
                        </p>
                        <p>
                            <img src={marker} alt="" />
                            транспортные предприятия
                        </p>
                        <p>
                            <img src={marker} alt="" />
                            сервисные и ремонтные базы
                        </p>
                    </div>
                </div>
                <img src={kom} alt="" />

            </section>

            <section className='container2'>
                <div className='secondContainer'>
                    <h2>Преимущества<br /> бескаркасного<br /> хранилища<br /> техники</h2>

                    <div className='secondContent'>
                        <h3>Свободный пролет без<br /> колонн</h3>
                        <p>Отсутствие внутренних опор позволяет<br />
                            свободно размещать крупную технику и<br />
                            использовать погрузочное оборудование.</p>
                    </div>

                    <div className='secondContent'>
                        <h3>Усиленное основание</h3>
                        <p>Устраиваем бетонные или асфальтовые<br />
                            полы, рассчитанные на вес спецтехники и<br />
                            интенсивное движение.</p>
                    </div>

                    <div className='secondContent'>
                        <h3>Надежная защита<br /> от осадков</h3>
                        <p>Герметичная конструкция защищает<br />
                            материалы от влаги, снега и атмосферных<br />
                            воздействий.</p>
                    </div>

                    <div className='secondContentBlue'>
                        <h3>Строительство<br /> под ключ</h3>
                        <p>Берем на себя проектирование,<br />
                            производство, монтаж и сдачу объекта в<br /> эксплуатацию.</p>
                    </div>

                    <div className='secondContent'>
                        <h3>Возможность<br /> утепления</h3>
                        <p>При необходимости выполняем утепление<br />
                            ППУ для эксплуатации техники в холодное<br />
                            время года.</p>
                    </div>

                </div>
            </section>

            <section className='fifth'>
                <h1>Как мы строим надежные<br /> бескаркасные ангары</h1>
                <div className='fifthContent'>
                    <div className='fifthBlock'>
                        <h2>
                            <img src={one} alt="" />
                            Консультация
                        </h2>
                        <p>
                            Обсуждаем задачи, назначение ангара,<br />
                            объем хранения и регион строительства.<br />
                            Определяем оптимальные размеры, тип<br />
                            основания и необходимость утепления или<br />
                            климатических систем.
                        </p>
                        <div className='fifthReview'>
                            <img src={test} alt="" />
                        </div>
                    </div>

                    <div className='fifthBlock'>
                        <h2>
                            <img src={two} alt="" />
                            Расчет и проектирование
                        </h2>
                        <p>Выполняем инженерный расчет<br />
                            конструкции с учетом снеговых и ветровых<br />
                            нагрузок вашего региона. Подготавливаем<br />
                            проектную документацию и точную смету<br />
                            без скрытых расходов.</p>
                    </div>

                    <div className='fifthBlock'>
                        <h2>
                            <img src={three} alt="" />
                            Заключение договора
                        </h2>
                        <p>Фиксируем стоимость, сроки и<br />
                            гарантийные обязательства. Прописываем<br />
                            все этапы работ и ответственность сторон,<br />
                            чтобы вы были юридически защищены.</p>
                    </div>

                    <div className='fifthBlock'>
                        <h2>
                            <img src={four} alt="" />
                            Производство на объекте.
                        </h2>
                        <p>Доставляем на площадку собственное<br />
                            мобильное оборудование и изготавливаем<br />
                            арочные конструкции непосредственно на<br />
                            объекте. Производственный процесс<br />
                            выполняется с соблюдением требований<br />
                            ГОСТ и СНиП. Контроль качества<br />
                            осуществляется на каждом этапе<br />
                            изготовления.</p>
                    </div>

                    <div className='fifthBlock'>
                        <h2>Монтаж</h2>
                        <p>После изготовления выполняем<br />
                            профессиональный монтаж конструкций.<br />
                            Подготавливаем основание, соблюдаем<br />
                            все технические нормы и требования<br />
                            безопасности, обеспечиваем точную<br />
                            установку и надежность конструкции.</p>
                    </div>

                    <div className='fifthBlock'>
                        <h2>
                            <img src={six} alt="" />
                            Сдача объекта
                        </h2>
                        <p>Проверяем качество выполненных работ,<br />
                            передаем объект заказчику<br />
                            и предоставляем гарантийные<br />
                            обязательства. Ангар полностью готов<br />
                            к эксплуатации.</p>

                        <div className='fifthReview'>
                            <img src={test1} alt="" />
                        </div>
                    </div>

                </div>

            </section>

        </div>
    )
}

export default FivePage;
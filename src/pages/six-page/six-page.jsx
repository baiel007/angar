import './six-page.css'
import animals from '../../assets/animals.svg'
import li from '../../assets/li.svg'
import li1 from '../../assets/li1.svg'
import li2 from '../../assets/li2.svg'
import cow from '../../assets/cow.png'
import marker from '../../assets/marker.png'
import one from '../../assets/one.png'
import two from '../../assets/two.png'
import three from '../../assets/three.png'
import four from '../../assets/four.png'
import six from '../../assets/six.png'
import test from '../../assets/test.png'
import test1 from '../../assets/test1.png'

function SixPage() {
    return (
        <div className='six-page'>
            <section className='six1'>
                <div className='six-content'>
                    <h1>Бескаркасные ангары<br /> для содержания КРС</h1>
                    <p>Надежные животноводческие помещения под ключ<br />
                        для содержания крупного рогатого скота.<br />
                        Проектирование с учетом вентиляции, нагрузок и<br />
                        круглогодичной эксплуатации.</p>
                    <button>Подобрать ангар</button>
                </div>
            </section>

            <section className='grain-info'>
                <div className='info-top' >
                    <h4>Помещение для содержания КРС должно обеспечивать<br />
                        стабильный микроклимат, защиту от осадков и устойчивость<br />
                        к эксплуатационным нагрузкам.<br />
                        Бескаркасные ангары позволяют создать просторное,<br />
                        безопасное и экономичное животноводческое помещение,<br />
                        адаптированное под технологию содержания и поголовье.</h4>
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
                            молочные комплексы
                        </p>
                        <p>
                            <img src={marker} alt="" />
                            мясные хозяйства
                        </p>
                        <p>
                            <img src={marker} alt="" />
                            сельскохозяйственные кооперативы
                        </p>
                    </div>
                </div>
                <img src={cow} alt="" />

            </section>

            <section className='container2'>
                <div className='secondContainer'>
                    <h2>Преимущества<br /> бескаркасного<br /> ангара для<br /> содержания КРС</h2>

                    <div className='secondContent'>
                        <h3>Свободный пролет без<br /> колонн</h3>
                        <p>Отсутствие колонн упрощает организацию<br />
                            стойловых мест, проходов и кормовых<br /> линий.</p>
                    </div>

                    <div className='secondContent'>
                        <h3>Продуманная<br /> вентиляция</h3>
                        <p>Проектируем систему естественной или<br />
                            принудительной вентиляции для<br />
                            поддержания оптимального микроклимата.</p>
                    </div>

                    <div className='secondContent'>
                        <h3>Утепление при<br /> необходимости</h3>
                        <p>Выполняем напыление ППУ для<br />
                            эксплуатации в холодное время года и<br />
                            снижения теплопотерь.</p>
                    </div>

                    <div className='secondContentBlue'>
                        <h3>Строительство<br /> под ключ</h3>
                        <p>Берем на себя проектирование,<br />
                            производство, монтаж и сдачу объекта в<br /> эксплуатацию.</p>
                    </div>

                    <div className='secondContent'>
                        <h3>Быстрое возведение</h3>
                        <p>Бескаркасная технология позволяет<br />
                            сократить сроки строительства без потери<br /> надежности.</p>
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

export default SixPage;
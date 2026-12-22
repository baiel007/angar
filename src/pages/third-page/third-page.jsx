import './third-page.css'
import natural from '../../assets/natural.svg'
import li from '../../assets/li.svg'
import li1 from '../../assets/li1.svg'
import li2 from '../../assets/li2.svg'
import vegetables from '../../assets/vegetables.svg'
import marker from '../../assets/marker.png'
import one from '../../assets/one.png'
import two from '../../assets/two.png'
import three from '../../assets/three.png'
import four from '../../assets/four.png'
import six from '../../assets/six.png'
import test from '../../assets/test.png'
import test1 from '../../assets/test1.png'

function ThirdPage() {
    return (
        <div className='third-page'>
            <section className='hero'>
                <div className='hero-content'>
                    <h1>Бескаркасные ангары для<br /> хранения овощей
                        под<br /> ключ</h1>
                    <p>Надежные овощехранилища с утеплением<br />
                        и климатическими системами.<br />
                        Проектируем с учетом снеговых и ветровых нагрузок<br />
                        вашего региона.</p>
                    <button>Подобрать ангар</button>
                </div>
            </section>

            <section className='hero-info'>
                <div className='hero-top' >
                    <h4>Овощехранилище — это не просто ангар, а технологичный объект, где<br />
                        важно поддерживать стабильную температуру, влажность и<br />
                        вентиляцию.Мы строим бескаркасные ангары, которые адаптируются<br />
                        под требования хранения конкретной продукции и позволяют<br />
                        сохранить урожай без потерь.</h4>
                    <button>нужен АНГАР</button>
                </div>

                <div className='hero-bottom'>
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
                            овощные базы
                        </p>
                        <p>
                            <img src={marker} alt="" />
                            оптовые склады
                        </p>
                        <p>
                            <img src={marker} alt="" />
                            перерабатывающие предприятия
                        </p>
                    </div>
                </div>
                <img src={vegetables} alt="" />

            </section>

            <section className='container2'>
                <div className='secondContainer'>
                    <h2>Преимущества<br /> бескаркасного<br /> овощехранилища</h2>

                    <div className='secondContent'>
                        <h3>Максимальная<br /> полезная площадь</h3>
                        <p>Отсутствие каркаса позволяет эффективно<br />
                            использовать внутреннее пространство<br />
                            без колонн и ограничений.</p>
                    </div>

                    <div className='secondContent'>
                        <h3>Утепление ППУ</h3>
                        <p>Напыление пенополиуретана<br />
                            обеспечивает герметичность,<br />
                            энергоэффективность и стабильную<br />
                            температуру внутри помещения.</p>
                    </div>

                    <div className='secondContent'>
                        <h3>Вентиляция и климат</h3>
                        <p>Проектируем систему воздухообмена и<br />
                            при необходимости устанавливаем<br />
                            климатическое оборудование для<br />
                            поддержания оптимальных условий<br /> хранения.</p>
                    </div>

                    <div className='secondContentBlue'>
                        <h3>Расчет нагрузок</h3>
                        <p>Каждый объект рассчитывается с учетом<br />
                            снеговых и ветровых нагрузок региона<br />
                            строительства, что гарантирует<br />
                            устойчивость конструкции.</p>
                    </div>

                    <div className='secondContent'>
                        <h3>Прочные полы</h3>
                        <p>Выполняем устройство бетонных или<br />
                            асфальтовых полов с учетом нагрузок от<br />
                            техники и хранения продукции.</p>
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

export default ThirdPage;
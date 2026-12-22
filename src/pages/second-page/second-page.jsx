import './second-page.css'
import li from '../../assets/li.svg'
import li1 from '../../assets/li1.svg'
import li2 from '../../assets/li2.svg'
import wheat from '../../assets/wheat.svg'
import one from '../../assets/one.png'
import two from '../../assets/two.png'
import three from '../../assets/three.png'
import four from '../../assets/four.png'
import six from '../../assets/six.png'
import test from '../../assets/test.png'
import test1 from '../../assets/test1.png'

function SecondPage() {
    return (
        <div className='second-page'>
            <section className='grain-hero'>
                <div className='grain-content'>
                    <h1>Бескаркасные ангары для<br /> хранения зерна
                        и <br /> сельхозпродукции</h1>
                    <p>Надёжные ангары под ключ с учетом снеговых
                        и ветровых<br /> нагрузок вашего региона.Проектирование, монтаж,<br /> утепление, полы и климат<br />
                        — в одном договоре.</p>
                    <button>Подобрать ангар</button>
                </div>
            </section>

            <section className='grain-info'>
                <div className='info-top' >
                    <h4>Мы предлагаем строительство бескаркасных ангаров, специально<br />
                        адаптированных для хранения зерновых и других видов<br />
                        сельскохозяйственной продукции.Такие ангары обеспечивают<br />
                        оптимальные условия хранения благодаря продуманной конструкции,<br />
                        высокой прочности и долговечности.</h4>
                    <button>нужен АНГАР</button>
                </div>

                <div className='info-bottom'>
                    <img src={li} alt="" />
                    <img src={li1} alt="" />
                    <img src={li2} alt="" />
                </div>
            </section>

            <section className='second-block'>
                <div className='second-left'>
                    <h2>Для кого подходит</h2>
                    <ul>
                        <li>сельхозпроизводителям</li>
                        <li>агрохолдингам</li>
                        <li>фермерским хозяйствам</li>
                        <li>торговым базам</li>
                        <li>логистическим компаниям</li>
                    </ul>
                </div>

                <div className='second-right'>
                    <img src={wheat} alt="" />
                </div>
            </section>

            <section className='container2'>
                <div className='secondContainer'>
                    <h2>Преимущества<br /> наших<br /> зернохранилищ</h2>

                    <div className='secondContent'>
                        <h3>Проектирование с<br /> учетом нагрузки</h3>
                        <p>Перед началом работ мы выполняем<br />
                            точный расчет снеговых и ветровых<br />
                            нагрузок, чтобы ангар выдерживал<br />
                            климатические особенности вашего<br /> региона.</p>
                    </div>

                    <div className='secondContent'>
                        <h3>Грамотная вентиляция</h3>
                        <p>Чтобы зерно сохранялось долго и<br />
                            качественно, мы учитываем требования к<br />
                            воздухообмену и влажности, а также при<br />
                            необходимости интегрируем системы<br /> вентиляции.</p>
                    </div>

                    <div className='secondContent'>
                        <h3>Надежная<br /> конструкция</h3>
                        <p>Все ангары спроектированы по нормам<br />
                            ГОСТ и СНиП, из качественных материалов,<br />
                            что обеспечивает максимальную<br />
                            прочность и эксплуатационную<br /> устойчивость.</p>
                    </div>

                    <div className='secondContentBlue'>
                        <h3>Разные<br /> модификации под<br /> задачи</h3>
                        <p>Мы строим ангары для сезонного и<br />
                            круглогодичного хранения зерна, с учетом<br />
                            объема продукции, климатических<br />
                            условий, типа склада и технологии<br /> хранения.</p>
                    </div>

                    <div className='secondContent'>
                        <h3>Утепление и полы</h3>
                        <p>Возможна комплектация утеплением<br />
                            (ППУ), устройством бетонных или<br />
                            асфальтовых полов, что делает ангар<br />
                            готовым к интенсивной эксплуатации.</p>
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

export default SecondPage;
import './four-page.css'
import brick from '../../assets/brick.svg'
import li from '../../assets/li.svg'
import li1 from '../../assets/li1.svg'
import li2 from '../../assets/li2.svg'
import marker from '../../assets/marker.png'
import men from '../../assets/men.svg'
import one from '../../assets/one.png'
import two from '../../assets/two.png'
import three from '../../assets/three.png'
import four from '../../assets/four.png'
import six from '../../assets/six.png'
import test from '../../assets/test.png'
import test1 from '../../assets/test1.png'

function FourPage() {
    return (
        <div className='four-page'>
            <section className='four1'>
                <div className='four-content'>
                    <h1>Бескаркасные ангары для хранения<br />
                        строительных материалов</h1>
                    <p>Надежные складские ангары под ключ для хранения цемента, металлопроката,<br />
                        сухих смесей, пиломатериалов и другой продукции.Проектирование и<br />
                        строительство с учетом нагрузок вашего региона.</p>
                    <button>Подобрать ангар</button>
                </div>
            </section>

            <section className='grain-info'>
                <div className='info-top' >
                    <h4>Для хранения строительных материалов важно обеспечить защиту от<br />
                        влаги, осадков и перепадов температур.Бескаркасные ангары — это<br />
                        практичное и экономичное решение, которое позволяет организовать<br />
                        полноценный склад с большой полезной площадью и минимальными<br />
                        затратами на строительство.</h4>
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
                            строительные компании
                        </p>
                        <p>
                            <img src={marker} alt="" />
                            базы стройматериалов
                        </p>
                        <p>
                            <img src={marker} alt="" />
                            поставщики металлопроката
                        </p>
                        <p>
                            <img src={marker} alt="" />
                            производственные предприятия
                        </p>
                        <p>
                            <img src={marker} alt="" />
                            логистические комплексы
                        </p>
                    </div>
                </div>
                <img src={men} alt="" />

            </section>

            <section className='container2'>
                <div className='secondContainer'>
                    <h2>Преимущества<br /> бескаркасного<br /> хранилища для<br /> строительных<br /> материалов</h2>

                    <div className='secondContent'>
                        <h3>Свободная<br /> внутренняя площадь</h3>
                        <p>Отсутствие внутренних колонн позволяет<br />
                            хранить крупногабаритные материалы и<br />
                            свободно использовать погрузочную<br /> технику.</p>
                    </div>

                    <div className='secondContent'>
                        <h3>Прочность<br /> и устойчивость</h3>
                        <p>Конструкция рассчитывается с учетом<br />
                            снеговых и ветровых нагрузок региона, что<br />
                            гарантирует безопасность хранения.</p>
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
                            производство, монтаж и сдачу объекта в<br />
                            эксплуатацию.</p>
                    </div>

                    <div className='secondContent'>
                        <h3>Усиленные полы</h3>
                        <p>Выполняем устройство бетонных или<br />
                            асфальтовых полов, рассчитанных на<br />
                            движение погрузчиков и тяжелой техники.</p>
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

export default FourPage;
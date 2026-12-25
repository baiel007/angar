import './home-page.css'
import block from '../../assets/i-block.png'
import block1 from '../../assets/i-block2.png'
import block2 from '../../assets/i-block3.png'
import li from '../../assets/li.svg'
import li1 from '../../assets/li1.svg'
import li2 from '../../assets/li2.svg'
import icon from '../../assets/icon.svg'
import one from '../../assets/one.png'
import two from '../../assets/two.png'
import three from '../../assets/three.png'
import four from '../../assets/four.png'
import six from '../../assets/six.png'
import test from '../../assets/test.png'
import test1 from '../../assets/test1.png'
import PopupPage from '../../companents/popup/popup'
import { useState } from 'react'

function HomePage() {

    const [modal, setModal] = useState(false)

    return (
        <div className='home-page'>
           
           {
            modal && <PopupPage close={setModal} />
           }
            <section className='main'>
                <div className='page'>
                    <h1>ВОЛГОГРАДСКИЕ<br /> АНГАРЫ</h1>
                    <p>Строительство бескаркасных ангаров под ключ<br />
                        для сельского хозяйства, техники и производства</p>
                    <button onClick={() => setModal(true)}>Подобрать ангар</button>
                    <div className=' container'>
                        <div className='block1'>
                            <img src={block} alt="" />
                            <h3>Опыт более 10 лет</h3>
                        </div>
                        <div className='block1'>
                            <img src={block1} alt="" />
                            <h3>Собственное оборудование</h3>
                        </div>
                        <div className='block1'>
                            <img src={block2} alt="" />
                            <h3>Цены без посредников</h3>
                        </div>
                    </div>
                </div>
            </section>

            <section className='second'>
                <div className='secondPage'>
                    <h1>Компания «Волгоградские Ангары» — команда<br />
                        специалистов с опытом более 10 лет в строительстве<br />
                        бескаркасных ангаров.</h1>
                </div>

                <div className='secondPage2'>
                    <img src={li} alt="" />
                    <img src={li1} alt="" />
                    <img src={li2} alt="" />
                </div>

                <div className='secondPage3'>
                    <div className='Page1'>
                        <h3>Более 10 лет опыта</h3>
                        <p>Мы строим ангары более 10 лет,<br />
                            поэтому на вашем объекте<br />
                            работают не новички, а<br /> специалисты с реальной<br />
                            практикой и пониманием всех<br />
                            технологических нюансов..</p>
                    </div>

                    <div className='Page1'>
                        <h3>Производство по ГОСТ <br />и СНиП</h3>
                        <p>Каждый ангар проектируется и<br />
                            возводится строго по требованиям<br /> ГОСТ и СНиП, с соблюдением<br />
                            норм безопасности и технических<br />
                            регламентов.</p>
                    </div>

                    <div className='Page1'>
                        <h3>Просчет снеговых<br />
                            и ветровых нагрузок</h3>
                        <p>Перед строительством мы<br />
                            выполняем точный расчет<br />
                            снеговых и ветровых нагрузок<br />
                            вашего региона, чтобы ангар<br />
                            служил десятилетиями.</p>
                    </div>

                    <div className='Page1'>
                        <h3>Прямые договоры<br /> с поставщиками</h3>
                        <p>Мы работаем напрямую<br /> с поставщиками материалов<br />
                            без посредников, что позволяет<br />
                            удерживать стоимость<br />
                            строительства.</p>
                    </div>

                </div>

            </section>

            <section className='third'>
                <div className='thirdPage'>
                    <div className='thirdPage2'>
                        <h1>Строительство бескаркасных ангаров</h1>
                    </div>

                    <div className='thirdPage1'>
                        <h4>Для хранения зерновых и масленичных культур</h4>
                        <button>Подробнее</button>
                    </div>

                    <div className='thirdPage1'>
                        <h4>Для хранения овощной продукции</h4>
                        <button>Подробнее</button>
                    </div>

                    <div className='thirdPage1'>
                        <h4>Для хранения строительных материалов</h4>
                        <button>Подробнее</button>
                    </div>

                    <div className='thirdPage1'>
                        <h4>Для хранения техники</h4>
                        <button>Подробнее</button>
                    </div>

                    <div className='thirdPage1'>
                        <h4>Для содержания КРС</h4>
                        <button>Подробнее</button>
                    </div>

                </div>

            </section>

            <section className='fourth'>
                <div className='fourthPage'>
                    <h1>Нагрузки и надежность конструкции</h1>

                    <div className='fourthContent'>
                        <div className='fourthBox'>
                            <img src={icon} alt="" />
                            <h2>Расчет снеговых нагрузок</h2>
                            <p>При проектировании ангара мы учитываем<br />
                                нормативную снеговую нагрузку вашего региона.<br />
                                Выполняем точные инженерные расчеты, чтобы<br />
                                конструкция выдерживала пиковые зимние осадки<br />
                                без деформаций и просадок. Это исключает риски<br />
                                аварийных ситуаций и продлевает срок службы<br /> объекта.</p>
                        </div>

                        <div className='fourthBox'>
                            <img src={icon} alt="" />
                            <h2>Расчет ветровых нагрузок</h2>
                            <p>Мы анализируем ветровой район строительства<br />
                                и рассчитываем устойчивость конструкции к порывам<br />
                                и длительным нагрузкам. Геометрия ангара и толщина<br />
                                металла подбираются таким образом, чтобы<br />
                                обеспечить максимальную прочность и стабильность<br />
                                при эксплуатации.</p>
                        </div>

                        <div className='fourthBox'>
                            <img src={icon} alt="" />
                            <h2>Адаптация под регион строительства</h2>
                            <p>Каждый объект проектируется индивидуально —<br />
                                с учетом климатических особенностей, типа грунта<br />
                                и условий эксплуатации. Это позволяет создать ангар,<br />
                                который будет эффективно работать как в южных,<br />
                                так и в северных регионах.</p>
                        </div>

                        <div className='fourthBox'>
                            <img src={icon} alt="" />
                            <h2>Долговечность конструкции</h2>
                            <p>Использование качественного металла, соблюдение<br />
                                ГОСТ и СНиП, а также точные инженерные расчеты<br />
                                обеспечивают срок службы ангара на десятилетия.<br />
                                Конструкция сохраняет прочность, герметичность<br />
                                и эксплуатационные характеристики даже<br />
                                при интенсивном использовании.</p>
                        </div>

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
    );
}
     
export default HomePage;
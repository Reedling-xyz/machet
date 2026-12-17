import './main_banner.css'

export default function Mainbnr() {
    return(
        <>
            <div className = 'bg_image'>
                <div className="forgor">
                    <div className="inner">
                        <h3>УМНАЯ БУТЫЛКА</h3>
                        <div className="marginizer"></div>
                        <div className="twosided">
                            <div id="side_1"></div>
                            <div id="side_2">
                                <h1>Стеклянная бутылка от воды с откидной крышкой</h1>
                                <div className="spandiv">
                                    <span>Мы предлагаем полный спектр продуктов, предназначенных для роста вместе с вашей семьей на всех этапах жизни от младенца до взрослого - или «от колыбели до стола», как мы любим говорить.</span>
                                </div>
                                <div className="button1">посмотреть детали</div>
                            </div>
                        </div>
                    </div>
                    <div className="options">
                        <div className="lines"></div>
                        <div className="lines"></div>
                        <div className="lines"></div>
                    </div>
                </div>
            </div>
        </>
    )
}
import {FaEnvelope, FaPhone, FaWhatsapp} from 'react-icons/fa'
import "../css/Footer.css"

function Footer(){

    return(
        <div className='footer'>
            <div className="contact">
                    <FaEnvelope size={35}/>
                    <div className="contact-form">
                        <p>EMAIL SUPPORT</p>
                        <a href="mailto:emmanueladesemoye@gmail.con" target="_blank" rel="noopener norefferer">ernesto@cms.com</a>
                    </div>
                </div>

                <div className="contact">
                    <FaPhone size={35}/>
                    <div className="contact-form">
                        <p>PHONE SUPPORT</p>
                        <a href="tel:+2348027415876" target="_blank" rel="noopener norefferer">08027415876</a>
                    </div>
                </div>

                <div className="contact">
                    <FaWhatsapp size={35}/>
                    <div className="contact-form">
                        <p>WHATSAPP</p>
                        <a href="https://wa.me/2348102741536" target="_blank" rel="noopener norefferer">08127415876</a>
                    </div>
                </div>
        </div>
    )
}
export default Footer
import { Menu, Search, User, ShoppingCart, Heart } from 'lucide-react';
import styles from "./puma.css";

const products = [
    {
        img: "/puma/ProFoam.jpg",
        name: "ProFoam Women's Running Shoes",
        price: "₹4,549",
        old: "₹6,999",
        off: "-35%"
    },
    {
        img: "/puma/Questblitz.jpg",
        name: "Questblitz Mid Men's Running Shoes",
        price: "₹4,549",
        old: "₹6,999",
        off: "-25%"
    },
    {
        img: "/puma/Cali.jpg",
        name: "Cali Court Match Women's Sneakers",
        price: "₹4,549",
        old: "₹6,999",
        off: "-30%"
    },
    {
        img: "/puma/Softride.jpg",
        name: "Softride Pro Dynamic Flex Men's Running Shoes",
        price: "₹4,549",
        old: "₹6,999",
        off: "-35%"
    },
    {
        img: "/puma/ProFoam.jpg",
        name: "ProFoam Women's Running Shoes",
        price: "₹4,549",
        old: "₹6,999",
        off: "-35%"
    },
]

export default function Puma() {
    return (
        <div>
            <Navbar />
            <a href='/useeffect'>useeffect</a>
            <Header />
            <Hero />
            <Offer />
            <DoD />
            <Offer1 />
            <Extra />
            <Promo />
            <Banner />
        </div>
    )
}

function Navbar() {
    return (
        <div className='Banner'><p>🚚 2-DAY DELIVERY IN MUMBAI, PUNE, HYDERABAD, CHENNAI, CHANDIGARH & LUCKNOW!</p></div>
    )
}

function Header() {
    return(
        <div className='Header'>
           <div className='Nav'>
                <p className='Logo'><img src="/puma/logo.svg" /></p>
                <div className='Nav1'>
                    <p className='New'>New</p>
                    <p className='Sports'>Sports</p>
                    <p className='Men'>Men</p>
                    <p className='Women'>Women</p>
                    <p className='Ms'>Motorsport</p>
                    <p className='Ls'>Lifestyle</p>
                    <p className='Kids'>Kids</p>
                    <p className='Sales'>Sales</p>
                </div>
        </div>
            <p className='Icons'>
                <div className='Searchbox'>
                    <Search size= {20} />
                    <div className='text'>SEARCH</div>
                    </div>
                <div className='Heart'><Heart size= {20} /></div>
                <div className='Cart'><ShoppingCart size= {20} /></div>
                <div className='User'><User size= {20} /></div>
            </p>
        </div>
    )
}

function Hero() {
    return (
        <div className='Herobanner'>
            <img src= "/puma/banner.jpg" className="Heroimg"/>
            <div className='Herotext'>
                <h2>EXTRA 25% OFF</h2>
                <h2>ON EVERYTHING*</h2>
                <p>Auto-applied at checkout</p>
                <p>Ends in</p>
                <div className='Time'>
                    <h2>01 07 15 13</h2>
                    <p>DAYS HOURS MINUTES SECONDS</p>
                </div>
                <button>FOR HIM</button>
                <button>FOR HER</button>
            </div>
            
        </div>
    )
}

function Offer() {
    return(
      <div> 
            <div className='text'>   
                <h1>ROARING DEALS</h1>
                <h2>EXTRA 25% OFF ON EVERYTHING*</h2>
            </div>
            
            <div className='Circlerow'>
                 <div className='Circleitem'><img src="/puma/sneakers.jpg" className='circle'></img></div>
                 <div className='Circleitem'><img src="/puma/shoes.jpg"className='circle'></img></div>
                 <div className='Circleitem'><img src="/puma/essential.jpg"className='circle'></img></div>
                 <div className='Circleitem'><img src="/puma/slides.jpg"className='circle'></img></div>
                 <div className='Circleitem'><img src="/puma/ms.jpg"className='circle'></img></div>
                <div className='Circleitem'><img src="/puma/kids.jpg"className='circle'></img></div>
            </div>
            <div className='scrollsection'>
                <div className='scrollrow'>
                    <div className='card'><img src="/puma/sneakers.jpg" className='square'></img></div>
                    <div className='card'><img src="/puma/shoes.jpg" className='square'></img></div>
                    <div className='card'><img src="/puma/essential.jpg" className='square'></img></div>
                    <div className='card'><img src="/puma/slides.jpg" className='square'></img></div>
                    <div className='card'><img src="/puma/ms.jpg" className='square'></img></div>
                    <div className='card'><img src="/puma/kids.jpg" className='square'></img></div>
                </div>
            </div>
      </div>
      
    )
}

function DoD() {
    return(
        <div className='scrollsection1'>
            <div className='scrollcontainer1'>
                {products.map((p,i) => (
                    <div className='card2 key={i}'>
                        <div className='imgbox'>
                            <img src={p.img} />
                            <span className='discount'>{p.off}</span>
                        </div>
                        <div className='info'>
                            <p className='name'>{p.name}</p>
                            <div className='pricebox'>
                                <span className='new'>{p.price}</span>
                                <span className='old'>{p.old}</span>
                            </div>
                        </div>
                    </div>
                ))}
                <div></div>

                
            </div>
        </div>
        
        
        
    )
}

function Offer1() {
    return(
        <div className='offer1'>
            <img src='/puma/banner1.jpg' className='bannerimg'/>
            <div className='buttons'>
                <h1>FLAT 25% OFF</h1>
                <h1>ON LATEST STYLES</h1>
                <p>Auto-applied at checkout</p>
                <button>FOR HIM</button>
                <button>FOR HER</button>
            </div>
            

        </div>
    )
}

function Extra() {
    return(
        <div className='section'>
            <h1>EXTRA 25% OFF ON ALL DISCOUNTED ITEMS</h1>
            <p>Auto-applied at checkout</p>

            <div className='row'>

                <div className='card1'>
                    <img src='/puma/him.jpg'/>
                    <div className='overlay'>
                        <h3>FOR HIM</h3>
                    </div>
                </div>
                <div className='card1'>
                    <img src='/puma/her.jpg'/>
                    <div className='overlay'>
                        <h3>FOR HER</h3>
                    </div>
                </div>
            
            </div>
        </div >
        
        
    )
}

function Promo() {
    return(
        <div className='promoimage'>
            <img src='/puma/rcb.jpg'/>
            <div className='title'>
                <h2>MADE FOR CHAMPIONS</h2>
                <p>2026 PUMA X RCB COLLECTION</p>
                <p>FRESHLY RESTOCKED</p>
                <div className='prbutton'>
                    <button>SHOP NOW</button>
                    <button>#RCBEVERYWHERE</button>
                </div>
            </div>
        </div>
    )
}

function Banner() {
    return(
         <div className='banner2'>
            <img src= "/puma/banner2.jpg" className="img2"/>
            <div className='b2text'>
                <h2>MIN 30%</h2>
                <h2>+EXTRA 25% OFF</h2>
                <p>Auto-applied at checkout</p>
                <button>SHOP NOW</button>
            </div>        
        </div>
    )
}

function Scroll() {
    return(
        <p></p>
    )
}

function Footer() {
    return(
        <p></p>
    )
}
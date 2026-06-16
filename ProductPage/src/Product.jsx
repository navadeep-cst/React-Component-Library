import flip from './assets/flipkart.png';
import ama from './assets/amazon.png';
import shoe from './assets/shoe.png';
import './Product.css';

const Product = () => {
    return (
        <div className='main'>
            <div>
                <div className='bgtxt'>
                <h1>YOUR FEET</h1>
                <h1>DESERVE</h1>
                <h1>THE BEST</h1>
                </div>
                <p>YOUR FEET DESERVE THE BEST AND WE’RE HERE TO</p>
                <p>HELP YOU WITH OUR SHOES.YOUR FEET DESERVE </p>
                <p>THE BEST AND WE’RE HERE TO HELP YOU WITH OUR </p>
                <p>SHOES.</p>
                <div className="button">
                    <button>Shop Now</button>
                    <button className='lt'>Category</button>
                </div>
                <div className='bt'>
                <p>Also Available On</p>
                <div className='img'>
                    <img src={flip} alt="Flipkart" />
                    <img src={ama} alt="Amazon" />
                </div>
                </div>
            </div>
            <div className="circle">
            <img className='shoe' src={shoe} alt="Shoe" />
            </div>
        </div>
    );
};

export default Product;

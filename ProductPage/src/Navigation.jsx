import logo from './assets/brand_logo.png';
import './Navigation.css';
const Navigation = () => {
     return (
        <div className='app'>  
          <nav>
            <div className="logo">
              <img src = {logo} alt = "logo" />
            </div>
            <ul>
              <li href="#">Menu</li>
              <li href="#">Location</li>
              <li href="#">About</li>
              <li href="#">Contact</li>
            </ul>
            <button>Login</button>
          </nav>
        </div>
      );
};

export default Navigation;

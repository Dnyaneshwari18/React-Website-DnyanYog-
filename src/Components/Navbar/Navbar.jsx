import React, { useEffect, useState } from 'react'
import './Navbar.css';
import logo from '../../assets/logo.png';
import  menu_icon from '../../assets/menu-icon.png';
import { Link} from "react-scroll";


const Navbar = () => {

  const[sticky, setSticky] = useState(false);

  useEffect(()=>{
    window.addEventListener('scroll', ()=>{
      window.scrollY > 500 ? setSticky(true) : setSticky(false);
    })
  },[]);
  
  const [mobileMenu, setMobileMenu] = useState(false);
  const toggleMenu = ()=>{
    mobileMenu ? setMobileMenu(false) : setMobileMenu(true);
  }

  return (
    <nav className={`navbar ${sticky? 'dark-nav': ''}`}>
        <img src={logo} alt="logo" className="logo" />

        <ul className={mobileMenu?'':'hide-mobile-menu'}>
            <li><Link to='hero' smooth={true} offset={-80} duration={500}>Home</Link></li>
            <li><Link to='Courses' smooth={true} offset={-300} duration={500}>Courses</Link></li>
            <li><Link to='Approach' smooth={true} offset={-150} duration={500}>Approach</Link></li>
            <li><Link to='Presentation' smooth={true} offset={-260} duration={500}>Presentation</Link></li> 
            <li><Link to='Testimonials' smooth={true} offset={-260} duration={500}>Testimonials</Link></li>         
            <li><Link to='Contact' smooth={true} offset={-260} duration={500} className='btn'>Contact us/</Link></li> 
        </ul>
        <img src={menu_icon} alt="" className='menu-icon' onClick={toggleMenu}/>
    </nav>
  );
};

export default Navbar;
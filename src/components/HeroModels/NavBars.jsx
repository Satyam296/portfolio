import React , {useState , useEffect} from 'react'
import {navLinks} from "../../constants/index"

const Navbars = () => {
  const [scrolled , setscrolled] = useState(false) ; 

  useEffect(()=>{
      const handleScroll = ()=>{
        const isScrolled = window.scrollY ; 
        if(isScrolled > 10){
        setscrolled(true) 
        }; 
      }
      window.addEventListener("scroll" , handleScroll) ; 
      return ()=> window.removeEventListener("scroll" , handleScroll) ; 
  }, [])
  return (
    <header className={`navbar ${scrolled?'scrolled' : 
    "not-scrolled"}`}>
       <div className="inner"> 
          <a className="logo" href="#hero">
            Satyam Chhetri
          </a>
          <nav className="desktop">
              <ul>
                {navLinks.map(({link , name})=>(
                  <li key={name} className="group">
                    <a href={link}>
                      <span>{name}</span>
                      <span className="underline"></span>
                    </a>
                  </li>
                ))}
              </ul>
          </nav>
          <nav href="#contact" className="contact-btn group">
              <div className="inner">
                  <span>Contact Me</span>
              </div>
          </nav>
       </div>
    </header>
  )
}

export default Navbars
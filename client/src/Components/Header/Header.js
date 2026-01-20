import React, {useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './header.css'
import { FaCartArrowDown } from 'react-icons/fa'

const Header = ({loginStatus}) => {
  // console.log("from headers : "+ loginStatus);
  
  const [isLogOut, setIsLogOut] = useState("Login");
  const [isSignOut, setIsSignOut] = useState("Signin");
    useEffect(()=>{
      if(loginStatus === "true"){
        setIsLogOut("Logout");
        setIsSignOut("Signout");
      }else{
        setIsLogOut("Login");
        setIsSignOut("Signin");
      }
    }, [loginStatus]);
    
    const [display,setDisplay]=useState('none')
    const [dropDownDisplay,setDropDownDisplay]=useState('none')
    const [menuLineOne,setMenuLineOne]=useState('')
    const [menuLineTwo,setMenuLineTwo]=useState('')
    const [menuLineThree,setMenuLineThree]=useState('')
    const [displayBrandNames,setDisplayBrandNames]=useState('none')
    const handleOpeningSideBar=()=>{
        setDisplay('flex') ;
        setMenuLineOne("translateY(10px) rotateZ(45deg)");
        setMenuLineTwo('transparent');
        setMenuLineThree("translateY(-10px) rotateZ(-45deg)")
        document.querySelector('.header__Menu__SideMenu').classList.add('open');
    }
    const handleClosingSideBar=(e)=>{
      setDisplay('none')
      setMenuLineOne("");
      setMenuLineTwo("");
      setMenuLineThree("")
      setDisplayBrandNames('none')
      document.querySelector('.header__Menu__SideMenu').classList.remove('open');
    }
    onclick=(e)=>{
      const className=e.target.className;
      (className === 'header__Menu__Line LineOne' ||
      className === 'header__Menu__Line LineTwo' ||
      className === 'header__Menu__Line LineThree' ||
      className === 'header__Menu smallMenu__item' ||
      className === 'header__Menu__SideMenu smallMenu__item') ?
      handleOpeningSideBar():handleClosingSideBar(e);
      if(display === 'flex'){
        (className === 'header__Menu__SideMenu smallMenu__item' || className === 'sideMenu__item') ?
        handleOpeningSideBar():handleClosingSideBar(e)
      }
      if(className === 'sideMenu__item brandInSmallMenu' && displayBrandNames === 'none'){
        setDisplayBrandNames('block')
        handleOpeningSideBar()
      }
      if(className === 'sideMenu__item brandInSmallMenu' && displayBrandNames === 'block'){
        setDisplayBrandNames('none')
        handleOpeningSideBar()
      }
      if(className === 'brandInLargeMenu' && dropDownDisplay === 'none' ){
        setDropDownDisplay('flex')
      }
      else{
        setDropDownDisplay('none')
      }
    }
  return (
    <header>
        <div className="header__logo">
          <p className='header__p'><Link to="/"><span className='p__partOne'>JRM</span>obiles</Link></p>
        </div>       
        <div className="largeMenu">
          <p className='login largeMenu__item'><Link to="/login">{isLogOut}</Link></p>
          <p className='signup largeMenu__item'><Link to="/signup">{isSignOut}</Link></p>
          <p className='home largeMenu__item'><Link to="/">Home</Link></p>
          <div className='brandsDiv largeMenu__item'><p className='brandInLargeMenu'>Brand<FaCartArrowDown/></p>
            <div className='dropDown largeMenu__item' style={{display:dropDownDisplay}}>
                <p><Link to="/brand/Vivo">Vivo</Link></p>
                <p><Link to="/brand/Samsung">Samsung</Link></p>
                <p><Link to="/brand/Realme">Realme</Link></p>
                <p><Link to="/brand/Poco">Poco</Link></p>
                <p><Link to="/brand/Apple">Apple</Link></p>
                <p><Link to="/brand/Oneplus">1+plus</Link></p>
            </div>
          </div>
          <p className='help largeMenu__item'><Link to="/help">Help</Link></p>
          <p className='about largeMenu__item'><Link to="/about">About</Link></p>
        </div>
        <div className="smallMenu">
          <div className="header__Menu smallMenu__item">
              <div className="header__Menu__Line LineOne"style={{transform:menuLineOne}}></div>
              <div className="header__Menu__Line LineTwo"style={{backgroundColor:menuLineTwo}}></div>
              <div className="header__Menu__Line LineThree"style={{transform:menuLineThree}}></div>
          </div>
          <aside className="header__Menu__SideMenu smallMenu__item"style={{display:display}}>
                <div className="sideMenu__Div">
                <Link to="/"><p className='sideMenu__item home'>Home</p></Link>
                  <p className='sideMenu__item brandInSmallMenu'>Brands</p>
                  <div className="sideMenu__Item BrandsNames" style={{display:displayBrandNames}}>
                  <Link to="/brand/Vivo"><p>Vivo</p></Link>
                    <Link to="/brand/Samsung"><p>Samsung</p></Link>
                    <Link to="/brand/Realme"><p>Realme</p></Link>
                    <Link to="/brand/Poco"><p>Poco</p></Link>
                    <Link to="/brand/Apple"><p>Apple</p></Link>
                    <Link to="/brand/Oneplus"><p>1+plus</p></Link>
                  </div>
                  <Link to="/help"><p className='sideMenu__item'>Help</p></Link>
                  <p className='login largeMenu__item'><Link to="/login">{isLogOut}</Link></p>
                  <p className='signup largeMenu__item'><Link to="/signup">{isSignOut}</Link></p>
                  <Link to="/about"><p className='sideMenu__item'>About</p></Link>
                </div>
          </aside>
        </div>
    </header>
  )
}

export default Header
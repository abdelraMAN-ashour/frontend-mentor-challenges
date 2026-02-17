import classes from "./NavBar.module.css";
import logo from "/images/logo.svg";
import avatar from "/images/image-avatar.png";
import NavBarListItem from "./NavBarListItem/NavBarListItem";
import Cart from "./Cart/Cart";
import { useEffect, useState } from "react";
export default function NavBar({cartData ,onDeleteItem ,onCheckOut}) {
  const listItems = ["Collections", "Men", "Women", "About", "Contact"];

  const [showNavMenu,setShowNavMenu] = useState(false);
  const [activeAvatar,setActiveAvatar] =useState(false);
  const [activeNavItem,setActiveNavItem] = useState('');
  function handleClick(){
    setShowNavMenu((old)=>{
      if(old)document.body.classList.remove('body-hide');
      else document.body.classList.add('body-hide');
      return !old
    });
  }

  useEffect(()=>{
    const changeWidth=window.matchMedia('(max-width: 1024px)');
    const fn=(e)=>{
      if(!e.matches){
        setShowNavMenu(false);
        document.body.classList.remove('body-hide');
      }
    }
    fn(changeWidth);
    changeWidth.addEventListener('change',fn);
    return ()=>changeWidth.removeEventListener('change',fn);
  },[])

  function handleActiveAvatar(){
    setActiveAvatar((old)=>!old)
  }

  function handleActiveNavItem(item){
    setActiveNavItem(item);
  }

  return (
    <div className={classes.container}>
      <button className={[classes["mobile-bars"],(showNavMenu?classes['mobile-bars-rotate']:'')].join(' ')} onClick={handleClick}>
        <span></span>
        <span></span>
        <span></span>
      </button>
      <img src={logo} alt="logo" className={classes.logo} />
      {showNavMenu&&<div className={classes.overlay}  onClick={handleClick}></div>}
      <nav className={(showNavMenu?[classes.active,classes['move-right']].join(' '):'')}>
        {listItems.map((item) => (
          <NavBarListItem title={item} key={item} activeItem={item===activeNavItem} onSetActive={handleActiveNavItem} />
        ))}
      </nav>
      <Cart onCheckOut={onCheckOut} onDeleteItem={onDeleteItem} cartData={cartData} />
      <img  src={avatar} alt="avatar" className={[classes.avatar,(activeAvatar?classes['active-avatar']:'')].join(" ")} onClick={handleActiveAvatar}/>
    </div>
  );
}

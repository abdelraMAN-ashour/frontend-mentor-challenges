import classes from './NavBarListItem.module.css';

export default function NavBarListItem({title,onSetActive,activeItem}){
    return <li className={[classes.container,(activeItem?classes['set-active']:'')].join(' ')} onClick={()=>onSetActive(title)} >
        <p>{title}</p>
        <div></div>
    </li>
}
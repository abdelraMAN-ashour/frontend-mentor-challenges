import classes from './ThumbnailProduct.module.css';

export default function ThumbnailProduct({image,title,setActive,isActive}){
    return <button className={[classes.container,(isActive?classes.activecont:'')].join(' ')} onClick={()=>setActive(title)}>
        <img src={image} alt={'thumbnail '+title}  />
        <div className={[classes.overlay,(isActive?classes.active:'')].join(' ')}></div>
    </button>
}

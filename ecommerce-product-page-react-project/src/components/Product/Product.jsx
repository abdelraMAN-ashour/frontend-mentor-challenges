import { useEffect, useState } from "react";
import classes from "./Product.module.css";
import ThumbnailProduct from "./ThumnailProduct/ThumbnailProduct.jsx";
import images from "./images.js";
import Modal from "../Modal/Modal.jsx";

let imagesKeys = Object.keys(images);
export default function Product({ isModal = false }) {

  const [active, setActive] = useState(imagesKeys[0]);
  const [curPage, SetcurPage] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [isMobile,setIsMobile]=useState(false);
  function onNextImg() {
    SetcurPage((oldVal) => {
      oldVal = oldVal < imagesKeys.length - 1 ? oldVal + 1 : 0;
      setActive(imagesKeys[oldVal]);
      return oldVal;
    });
  }

  function onPrevImg() {
    SetcurPage((oldVal) => {
      oldVal = !oldVal ? imagesKeys.length - 1 : oldVal - 1;
      setActive(imagesKeys[oldVal]);
      return oldVal;
    });
  }

  function onSetActive(selected) {
    setActive(selected);
  }

  useEffect(()=>{
    const matchWidth=window.matchMedia(('(max-width: 600px)'));
    const fn=(e)=>{
      if(e.matches){
        hideModal()
      }
    };
    
    fn(matchWidth);

    matchWidth.addEventListener('change',fn)

    return ()=>matchWidth.removeEventListener('change',fn);
  },[])

  function onShowModal() {
    setShowModal(true);
    document.body.classList.add("body-hide");
  }

  function hideModal() {
    setShowModal(false);
    document.body.classList.remove("body-hide");
  }

  return (
    <div
      className={[classes.container, isModal ? classes.Mcontainer : ""].join(
        " ",
      )}
    >
      <div className={classes["main-img"]}>
        <button
          className={[classes.btnLeft, classes.btnPage].join(" ")}
          onClick={onPrevImg}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="18">
            <path
              d="M11 1 3 9l8 8"
              stroke="#1D2026"
              strokeWidth="3"
              fill="none"
              fillRule="evenodd"
            />
          </svg>
        </button>
        <img
          src={images[active].image}
          alt="main pro
        duct img"
        />
        <button
          className={[classes.btnRight, classes.btnPage].join(" ")}
          onClick={onNextImg}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="18">
            <path
              d="m2 1 8 8-8 8"
              stroke="#1D2026"
              strokeWidth="3"
              fill="none"
              fillRule="evenodd"
            />
          </svg>
        </button>
        {!showModal && (
          <button
            className={classes["show-modal"]}
            onClick={onShowModal}
          ></button>
        )}

        {showModal && !isModal && !isMobile &&(
          <Modal onHideModal={hideModal} />
        )}
      </div>
      <div className={classes.thumbnails}>
        {imagesKeys.map((image) => (
          <ThumbnailProduct
            key={image}
            image={images[image].thumbnail}
            title={image}
            isActive={active === image}
            setActive={onSetActive}
          />
        ))}
      </div>
    </div>
  );
}

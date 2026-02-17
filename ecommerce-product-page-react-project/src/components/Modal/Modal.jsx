import { createPortal } from "react-dom";
import classes from "./Modal.module.css";
import Product from "../Product/Product";

export default function Modal({onHideModal}) {
  return createPortal(
    <div className={classes.container}>
      <div className={classes.product}>
        <button onClick={onHideModal}>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="15">
            <path
              d="m11.596.782 2.122 2.122L9.12 7.499l4.597 4.597-2.122 2.122L7 9.62l-4.595 4.597-2.122-2.122L4.878 7.5.282 2.904 2.404.782l4.595 4.596L11.596.782Z"
              fill="#69707D"
              fillRule="evenodd"
            />
          </svg>
        </button>
        <Product isModal={true} />
      </div>
      <div className={classes.overlay}></div>
    </div>,
    document.getElementById("modal"),
  );
}

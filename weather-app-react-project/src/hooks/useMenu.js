import { useState } from "react";

export function useMenu(){
    const [show,setShow]=useState(false);
    function toggleMenu(){
        setShow(!show);
    }
    function close(){
        setShow(false);
    }

    function open(){
        setShow(true)
    }

    return {show,toggleMenu ,close,open};
}
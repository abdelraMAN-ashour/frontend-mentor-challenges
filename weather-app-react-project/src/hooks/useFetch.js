import { useEffect, useState } from "react";


export function useFetch(req,def){
 
    const [loading,setLoading] = useState(true);
    const [error,seterror] = useState(null);
    const [data,setData] = useState(def);
    useEffect(
        ()=>{
            setLoading(true)
            async function fetchData(){
                try {
                    const fetchedData =await req;
                    setData(fetchedData);
                } catch (error) {
                    seterror(error.message);
                }
                setLoading(false);
            }
            fetchData();
        },[req]
    )

    return {
        data,
        error,
        loading
    }
}
import { useEffect, useState } from "react"
import API from "../components/api"

function Browselost(){
    const [lostitems, setlostitems] = useState([])
    useEffect(()=>{
        const getlostitems = async()=>{
            try{  
                const response = await API.get("/api/browse/browselost")
                if(response.data.success === true){
                    setlostitems(response.data.data || []);
                }
                else{
                    console.log("No data")
                }
            }
            catch(error){
                console.log(error.response?.data?.message)
            }
        }
        getlostitems()
    },[])

    return(
        <>
            {lostitems.map((item) => (
                  <div key={item._id} className="bg-white p-4 rounded shadow-gray-500 shadow-lg mb-4">
                    <h2 className="font-bold">{item.itemname}</h2>
                    <p>Category: {item.itemcategory}</p>
                    <p>Description: {item.description}</p>
                    <p>Date: {item.date}</p>
                    <p>Location: {item.location}</p>
                  </div>
                ))
            }
        </>
    )
}
    
export default Browselost
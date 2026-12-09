import { useEffect, useState } from "react"
import Nav from "../components/nav"
import API from "../components/api"


function Dash(){
    const[userdata, setUserdata] = useState()
    useEffect(()=>{
        const getuser=async()=>{
            try{
                const token = localStorage.getItem("token")
                const response = await API.get("/api/users/getuser",{
                    headers:{
                        Authorization: `Bearer ${token}`  
                    }
                })
                if(response.data.success === true){
                    setUserdata(response.data.data);
                }
                else{
                    console.log(response.data.message)
                }
            } 
            catch(error){
                console.log(error.response?.data?.message)
            }
        }
        getuser()
    },[])
    return(
        <>
            <Nav/>
            <div className="bg-blue-500 mt-5 text-white py-2 px-4 ml-auto mr-5 w-fit rounded-lg">
                <div>{userdata?._id}</div>
                <div>{userdata?.name}</div>
                <div>{userdata?.email}</div>
            </div>
            </>
    )
}

export default Dash
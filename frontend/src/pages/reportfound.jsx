import { useState } from "react"
import {useNavigate } from "react-router-dom"
import API from "../components/api"

function Found(){
    const[founddata,setFounddata]=useState({
        itemname:"",
        itemcategory:"",
        description:"",
        date:"",
        location:"",
    })
    const navigate = useNavigate()

    const onSumbit = async(e)=>{
        e.preventDefault()
        try{
            const response = await API.post("/api/report/reportfound",founddata)
            if(response.data.success === true){
                alert(response.data?.message)
                navigate("/")
            }
        }
        catch(error){
            alert(error.response?.data?.message)
        }
    }

    function handlechange(e){
        setFounddata({
            ...founddata,
            [e.target.name] : e.target.value
        })
    }

    return(
        <div className="max-w-xl mx-auto bg-slate-100 p-6 rounded-xl drop-shadow-2xl shadow-gray-400">

        <h2 className="text-2xl font-bold mb-4 text-green-600">Report Found Item</h2>

        <form onSubmit={onSumbit} className="flex flex-col gap-4">
            <input type="text" name="itemname" value={founddata.itemname} onChange={handlechange} placeholder="Item Name" className="w-full border border-gray-500 p-3 rounded-lg"/>
            <input type="text" name="itemcategory" value={founddata.itemcategory} onChange={handlechange} placeholder="Category" className="w-full border border-gray-500 p-3 rounded-lg"/>
            <textarea placeholder="description" name="description" value={founddata.description} onChange={handlechange} className="w-full border border-gray-500 p-3 rounded-lg"/>
            <input type="date" name="date" value={founddata.date} onChange={handlechange} className="w-full border border-gray-500 p-3 rounded-lg"/>
            <input type="text" name="location" value={founddata.location} onChange={handlechange} placeholder="Found Location" className="w-full border border-gray-500 p-3 rounded-lg"/>
            <button type="submit" className="w-full bg-green-600 text-white p-3 rounded-lg">Submit Found Report</button>
        </form>

        </div>
    )
}

export default Found 
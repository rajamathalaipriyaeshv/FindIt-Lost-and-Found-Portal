import { useState } from "react"
import {useNavigate } from "react-router-dom"

function Found(){
    const[founddata,setFounddata]=useState({
        itemname:"",
        itemcategory:"",
        description:"",
        date:"",
        location:"",
        image:""
    })
    const navigate = useNavigate()

    function onSumbit(e){
        e.preventDefault()
        console.log(founddata)
        alert("Report Submitted Successfully")
        navigate("/browse",{state:founddata})
    }

    function handlechange(e){
        const { name, value, files, type } = e.target

        setFounddata({
            ...founddata,
            [name]: type === "file" ? files[0] : value
        })
    }

    return(
        <div className="max-w-xl mx-auto bg-slate-100 p-6 rounded-xl drop-shadow-2xl shadow-gray-400">

        <h2 className="text-2xl font-bold mb-4 text-green-600">Report Found Item</h2>

        <form onSubmit={onSumbit} className="flex flex-col gap-4">
            <input type="text" name="itemname" onChange={handlechange} placeholder="Item Name" className="w-full border border-gray-500 p-3 rounded-lg"/>
            <input type="text" name="itemcategory" onChange={handlechange} placeholder="Category" className="w-full border border-gray-500 p-3 rounded-lg"/>
            <textarea placeholder="description" name="description" onChange={handlechange} className="w-full border border-gray-500 p-3 rounded-lg"/>
            <input type="date" name="date" onChange={handlechange} className="w-full border border-gray-500 p-3 rounded-lg"/>
            <input type="text" name="location" onChange={handlechange} placeholder="Found Location" className="w-full border border-gray-500 p-3 rounded-lg"/>
            <input type="file" name="image" onChange={handlechange} className="w-full border border-gray-500 p-3 rounded-lg"/>
            <button className="w-full bg-green-600 text-white p-3 rounded-lg">Submit Found Report</button>
        </form>

        </div>
    )
}

export default Found 
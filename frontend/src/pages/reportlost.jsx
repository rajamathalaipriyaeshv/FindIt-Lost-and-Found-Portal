import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Lost(){
    const[lostdata,setLostdata]=useState({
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
        console.log(lostdata)
        alert("Report Submitted Successfully")
        navigate("/browse",{state:lostdata})
    }

    function handlechange(e){
        setLostdata({
            ...lostdata,
            [e.target.name] : e.target.value
        })
    }
    return(
        <div className="max-w-xl mx-auto bg-slate-100 p-6 rounded-xl drop-shadow-2xl shadow-gray-400">

        <h2 className="text-2xl font-bold mb-4 text-red-500">Report Lost Item</h2>

        <form onSubmit={onSumbit} className="flex flex-col gap-4">
            <input type="text" name="itemname" onChange={handlechange} placeholder="Item Name" className="w-full border border-gray-500 p-3 rounded-lg"/>
            <input type="text" name="itemcategory" onChange={handlechange} placeholder="Category" className="w-full border border-gray-500 p-3 rounded-lg"/>
            <textarea placeholder="description" name="description" onChange={handlechange} className="w-full border border-gray-500 p-3 rounded-lg"/>
            <input type="date" name="date" onChange={handlechange} className="w-full border border-gray-500 p-3 rounded-lg"/>
            <input type="text" name="location" onChange={handlechange} placeholder="Found Location" className="w-full border border-gray-500 p-3 rounded-lg"/>
            <input type="file" name="image" onChange={handlechange} className="w-full border border-gray-500 p-3 rounded-lg"/>
            <button className="w-full bg-red-500 text-white p-3 rounded-lg">Submit Lost Report</button>
        </form>

        </div>
    )

}

export default Lost
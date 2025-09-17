import { useState } from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";

export default function Profile(){
    const [show, setShow] = useState<boolean>(false)
    
    const showSidebar = ()=>{
        try {
            setShow(true)
        } catch (error) {
            console.error(error);
        }
    }
    return(
        <div className="bg-background w-screen h-screen">
            <div onMouseEnter={showSidebar}  className=" w-0.5 h-screen fixed">  
                {show&&<div onMouseLeave={()=>setShow(false)}>
                    <Sidebar isActive={'profile'} />
                </div>}
            </div>
            <div className="">
                <Navbar/>
            </div>
            <div className="px-10">
                <h1 className="text-blue-500 text-5xl font-bold pt-17">Profile</h1>
            </div>
        </div>
    )
} 
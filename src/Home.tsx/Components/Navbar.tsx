import { CgProfile } from "react-icons/cg";
import { IoLogoChrome } from "react-icons/io";



export default function Navbar(){
    
    
    return(
        
        <div className="bg-dark flex w-screen h-15 px-10 place-item-right fixed justify-between">
            <div className="flex text-light place-items-center">
                <p> <IoLogoChrome size={40}/></p>
                <h1 className=" text-2xl font-bold ">LOGO</h1>
            </div>
            <div className="flex gap-10 items-center place-items-center">
                <div className="flex gap-2 text-light">
                    <button className="border p-2 rounded-2xl cursor-pointer">Signin</button>
                    <button className="bg-primary p-2 rounded-2xl cursor-pointer">Signup</button>
                </div>
                <div>
                    <p className="text-3xl font-bold text-light hover:text-primary cursor-pointer"><CgProfile /></p>
                </div>
            </div>
        </div>
    )
}
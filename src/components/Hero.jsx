import hothvid from "../assets/hothvid.MOV"

export default function Hero() {
    return (
        <div className="">
            <div className="relative flex items-center text-center">
            <div className="w-screen h-full bg-black opacity-40 absolute z-10"></div>
            <div className="absolute top-0 right-0 left-0 bottom-0 m-auto text-center items-center flex flex-col justify-center z-20">
                <img src="../src/assets/2.png" className="w-40"/>
                <h1 className="text-3xl text-white">Help us give back to families fighting in the NICU.</h1>
                {/* <a className="text-white bg-blue-400 p-3 rounded-xl mt-4">Register / Donate now</a> */}
            </div>
            {/* <video src={hothvid} autoPlay loop muted type="video/quicktime" className="w-screen m-0 p-0 h-full"/> */}
            <img src="../src/assets/img_fullgroup.JPG" alt="picture of large group at the bottom of a hill." className="w-screen h-full"/>
            </div>
            
        </div>
    )
}
import hothvid from "../assets/hothvid.MOV"

export default function Hero() {
    return (
        <div className="">
            <div className="relative flex items-center text-center">
            <div className="w-screen h-full bg-black opacity-40 absolute z-10"></div>
            <div className="absolute top-0 right-0 left-0 bottom-0 m-auto text-center items-center flex flex-col justify-center z-20">
                <img src="../src/assets/New H4 Logo.png" className="w-10"/>
                <h1 className="text-3xl text-white">Help us give back to families fighting in the NICU.</h1>
                <a className="text-white bg-sky-400 p-3 rounded-xl mt-4">Get involved</a>
            </div>
            <video src={hothvid} autoPlay loop muted type="video/quicktime" className="w-screen m-0 p-0 h-full"/>
            
            </div>
            
        </div>
    )
}
import { Link } from "react-router-dom"

export default function About() {
    return (
        <section className="flex flex-col justify-center text-center">
            <div className="flex flex-col md:flex-row items-center py-14 px-4 gap-4">
                <div className="flex flex-col justify center text center md:w-1/2">
                    <h2 className="text-xl md:text-3xl mb-12 after:border-b-2 after:border-blue-400">What It Is</h2>
                    <p>Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra. 
                        Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra.
                    </p>
                    <br></br>
                    <p>Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra. 
                        Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra.
                    </p>
                    
                    <Link className="text-white bg-blue-400 p-3 rounded-xl my-8 mx-auto shadow-md hover:bg-blue-300 text-center w-3/6">
                        Register
                    </Link>
                </div>
                <img src="../src/assets/img_running1.jpg" className="rounded w-full h-full md:w-1/2 md:h-1/2 my-4" />
            </div>
            <div className="bg-neutral-200 py-14 px-4">
                <h2 className="text-xl md:text-3xl">How it Helps</h2>
                <img src="../src/assets/jacksonchancelogo (1).png" className="w-44 my-8 mx-auto"/>
                <p>Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra. 
                Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra.</p>
                <div className="flex flex-col w-full mx-auto my-16 justify-center gap-12 text-center items-center">
                    {/* <img src="../src/assets/runningman.png" className="w-32" /> */}
                    <img src="../src/assets/parking.png" className="w-32"/>
                    <p>Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra. 
                Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra.</p>
                </div>
            </div>
        </section>
    )
}
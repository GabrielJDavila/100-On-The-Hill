
export default function About() {
    return (
        <section className="flex flex-col justify-center text-center">
            <div className="py-14 px-4">
                <h2 className="text-xl md:text-3xl mb-12 after:border-b-2 after:border-blue-400">What It Is</h2>
                <p>Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra. 
                    Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra.
                </p>
                <br></br>
                <p>Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra. 
                    Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra.
                </p>
                
                <div className="flex flex-col justify-center items-center text-center m-auto w-3/6">
                    <a className="text-white bg-blue-400 p-3 rounded-xl my-12 w-full shadow-md hover:bg-blue-300">Register</a>
                </div>

                <img src="../src/assets/img_running1.jpg" className="rounded w-full h-full my-4" />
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
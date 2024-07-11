
export default function About() {
    return (
        <section className="flex flex-col justify-center text-center mt-4">
            <div className="py-8 px-4">
                <h2 className="text-2xl">What It Is</h2>
                <p>Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra. 
                    Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra.
                </p>
                <br></br>
                <p>Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra. 
                    Lorem ipsum nemo vir est qui mundum, not reddat meliorum. Fir rolium Plus Ultra.
                </p>
                
                <div className="flex flex-col justify-center items-center text-center m-auto w-3/6">
                    <a className="text-white bg-blue-400 p-3 rounded-xl mt-4 w-full">Register</a>
                    <a className="text-white bg-blue-400 p-3 rounded-xl mt-4 w-full">Donate</a>
                </div>

                <img src="../src/assets/img_running1.jpg" className="rounded w-full h-full my-4" />
            </div>
            <div className="bg-blue-400 py-8 px-4">
                <h2 className="text-2xl text-white">How it Helps</h2>
                <p></p>
            </div>
        </section>
    )
}
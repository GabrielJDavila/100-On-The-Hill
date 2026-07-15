import { Link } from "react-router-dom"

export default function About() {
    return (
        <section className="flex flex-col justify-center text-center">
            <div className="flex flex-col md:flex-row items-center py-14 lg:py-24 px-4 md:px-12 lg:px-24 gap-4 md:gap-24 m-auto">
                <div id="about" className="flex flex-col justify center text center md:w-1/2 lg:max-w-4xl">
                    <h2 className="text-xl md:text-3xl mb-12 after:border-b-2 after:border-blue-400">What It Is</h2>
                    <p>We are excited to bring back the 100s ON THE HILL for year 4!
                    My wife and I spent long and stressful months with our twin sons in the NICU at Lurie’s Hospital. 
                    Jackson Chance Foundation was an organization that provided us with free parking during our entire stay.
                    <br></br>
                    <br></br> 
                    With the stress and financial strain that comes with having kids in the NICU it was a blessing to have this great foundation to take some burden off of families like ours.
                    We knew once our journey in the NICU ended we would need to pay it forward and help other families by donating to this great foundation.
                    <br></br>
                    <br></br>
                    This year our goal is to raise $32,000 for the Jackson Chance Foundation!
                    <br></br>
                    <br></br>
                    Please help us and donate whatever you can. See you on the hill August 29th at 10am at Northside Park in Wheaton!
                    <br></br>
                    <br></br>
                    -Hank Ebeling
                    </p>
                    
                    <div className="flex flex-col md:flex-row items-center justify center my-8 gap-4">
                        <Link to="SignUp" className="text-white bg-blue-400 p-3 rounded-xl shadow-md hover:bg-blue-300 text-center w-3/6">
                            Register
                        </Link>
                        <a
                            href="https://events.handbid.com/lp/create-your-own-fundraiser/pages/h4training"
                            target="_blank"
                            className="text-black bg-yellow-400 p-3 rounded-xl shadow-md hover:bg-yellow-300 text-center w-3/6"
                        >
                            Donate
                        </a>
                    </div>
                    
                </div>
                <iframe
                    className="w-full h-64 md:h-96 max-w-2xl"
                    src="https://www.youtube.com/embed/b0BINhLJQU4?feature=share"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                ></iframe>
                {/* <img src="./img_running1.jpg" className="rounded w-full h-full md:w-1/2 md:h-1/2 my-4" /> */}
            </div>

            <div className="bg-neutral-200 py-14 px-4">
                <h2 className="text-xl md:text-3xl">How it Helps</h2>
                <div className="flex flex-col md:flex-row justify-center items-center py-14 md:px-12 lg:px-24 gap-16 md:gap-24 m-auto">
                    <div className="flex flex-col md:w-3/4 justify-center text-center gap-8 items-center lg:max-w-3xl">
                        <img src="./jacksonchancelogo (1).png" alt="Jackson Chance Foundation logo" className="w-44"/>
                        <p>NICU parking fees can cost more than $1,000 a month.
                        Jackson Chance Foundation partners with hospitals to provide complimentary parking passes to every family with a baby in the NICU.
                        They ensure that the financial burden of parking does not stand in the way of any parent being with their child.
                        </p>
                    </div>
                </div>
                
            </div>
        </section>
    )
}

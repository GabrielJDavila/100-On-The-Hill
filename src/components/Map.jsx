
export default function EventLocation() {
    return (
        <section className="py-14 px-4 text-center">
            <h2 className="text-xl md:text-3xl mb-12">How to Get There</h2>
            <div className="flex flex-col md:flex-row justify-center items-center gap-4">
                <div className="md:w-1/2">
                    <p>Location: 1300 N West St, Wheaton, IL 60187</p>
                    <br></br>
                    <p>Best parking are the southern most parking lots, one by the tennis/pickball courts and another right across the street from the playground and baseball field.</p>
                    <br></br>
                    <p>If you parked by the tennis/pickleball courts, walk slightly north and take a right at the shelter. The Hill is right around the corner. If parking by the baseball field,
                        take the path between the baseball field and the playground, and hang left as soon as you pass the playground.
                    </p>
                </div>
                <div className="md:w-1/2 my-12 text-center flex flex-col justify-center gap-4">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3239.465400138621!2d-88.1128984216474!3d41.87988873735619!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e54eb6524d29b%3A0xc868493e405d0703!2sNorthside%20Park!5e0!3m2!1sen!2sus!4v1720990352835!5m2!1sen!2sus"
                        referrerpolicy="no-referrer-when-downgrade"
                        className="w-full h-96"
                        loading="lazy"
                    ></iframe>
                </div>
            </div>
        </section>
    )
}
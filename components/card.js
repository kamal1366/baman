import Image from "next/image"




export default function Card(props){

    return(
        <>
        <section className="m-12 text-center text-white w-full max-w-64 rounded-md bg-indigo-800 hover:bg-indigo-900 p-4">

            <div>
                <Image src={props.src} alt="" width={300} height={300} className="hover:translate-y-2 transition duration-500"  />
            </div>
            <h1 className="border-b-1 pb-4">{props.header}</h1>
            <p className="mt-2">{props.message}</p><br/>
            <a href="tel:+989100218292">09100218292</a>

        </section>
        </>
    )
}
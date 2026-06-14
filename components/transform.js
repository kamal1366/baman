import Image from 'next/image'



export default function Transform(props){
    return(

<>

<Image src={props.loc} width={100} height={100} class="transition duration-3500 hover:zoom-50"  />

</>



    )
}
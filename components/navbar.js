'use client'
import Image from "next/image"




export default function Navbar(){

    return(

        <header className="bg-indigo-800 flex flex-row justify-between">
<div><Image src="/logo.svg" width={50} height={50} className="pt-4 mr-4" /></div>
            <div className="hidden md:block">
                <ul className="flex flex-row justify-center text-white">
                    <li className="m-8"></li>
                    <li className="m-8">صفحه اصلی</li>
                    <li className="m-8">بلاگ</li>
                    <li className="m-8">فرم</li>
                    <li className="m-8">درباره ما</li>
                    <li className="m-8">تماس با ما</li>

                </ul>
            </div>
            <div> 
  <button onClick={()=>document.getElementById('my_modal_3').showModal()} className="btn btn-square btn-ghost ml-12 text-white hover:bg-indigo-800 mt-4">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-5 w-5 stroke-current"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path> </svg>
    </button>
   
            </div>
        

        <dialog id="my_modal_3" className="modal">
  <div className="modal-box">
    <form method="dialog">
      {/* if there is a button in form, it will close the modal */}
      <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
    </form>
    <h3 className="font-bold text-lg">سلام</h3>
    <p className="py-4">اگر میخوای بیشتر صحبت کنیم تماس بگیر لطفا</p>
    <h1><a href="tel:+989100218292" className="hover:text-sky-900">09100218292</a></h1>
  </div>
</dialog>
        
        </header>
    )
}
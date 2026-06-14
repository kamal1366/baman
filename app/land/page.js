import Card from "@/components/card"
import Navbar from "@/components/navbar"
import Image from "next/image"


export default function Land(){

    return(
        <>
        <Navbar />
        
           
<div className="carousel w-full overflow-hidden mt-16 h-96">
  <div id="slide1" className="carousel-item relative w-full">
    <img
      src="https://img.daisyui.com/images/stock/photo-1625726411847-8cbb60cc71e6.webp"
      className="w-full" />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide4" className="btn btn-circle">❮</a>
      <a href="#slide2" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide2" className="carousel-item relative w-full">
    <img
      src="https://img.daisyui.com/images/stock/photo-1609621838510-5ad474b7d25d.webp"
      className="w-full" />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide1" className="btn btn-circle">❮</a>
      <a href="#slide3" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide3" className="carousel-item relative w-full">
    <img
      src="https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp"
      className="w-full" />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide2" className="btn btn-circle">❮</a>
      <a href="#slide4" className="btn btn-circle">❯</a>
    </div>
  </div>

</div>
        
        <container className="flex flex-row justify-center mt-24 mx-auto">
        <div className="flex flex-col md:flex-row bg-indigo-900 w-5/6 ">
          <Card src="/web.svg" header="آموزش" message="با کمک یکدیگر و معرفی منابع آموزشی یادگیری آسان میشود"/>
          <Card src="/customer.svg" header="انگیزش" message="تنهایی در این مسیر انگیزه را کاهش خواهد داد با تلاش هم قوی تر شویم"/>
          <Card src="/financial.svg" header="درآمد" message="ایده ها را بسازیم و درآمد را استفاده کنیم تا دیگران از کارهای ما لذت ببرند و در گوگل دیده شویم"/>

        </div>

        </container>

        </>
    )
}
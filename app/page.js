
import Image from "next/image";
import BannerImage from "../public/Banner.png";
import ProductsPage from "./products/page";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="" >
        
        <div className=" ">
          {/* ~~~~~Home Page Content~~~~~~~~~~~*/}
          <div className="w-full h-auto">
            <Image
              src={BannerImage}
              alt="Banner Image"
              className="object-cover overflow-hidden"
            />
          </div>
          <section className="container mx-auto py-4 md:py-8 lg:py-12 xl:py-14">
            <div className="flex justify-between items-center px-4">
              <div></div>
              <div className="btn  mr-3 border-orange-400 hover:rounded-md  text-orange-400 bg-white hover:bg-orange-400 hover:text-white">
                <Link href={"/products"}>See All</Link>
               </div>
            </div>
            <ProductsPage/>
          </section>
        </div>

      </div>
    </>

  );
}

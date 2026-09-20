import React from "react";
import H1 from "../components/common/H1";
import Button from "../components/form/Button";
import CustomInput from "../components/form/CustomInput";
import { DynamicIcon } from "lucide-react/dynamic";

function Home() {
  return (
    <>
      <div className=" w-full min-h-screen  border border-amber-400 p-10 my-7  flex flex-col items-start justify-center gap-2">
        <H1 className="pl-16">Flat 20% Off on First Order</H1>
        <h3>Give Clothes A Second Chance</h3>
        <h5>Premium thrift finds starting at affordable prices.</h5>
        <Button>SHOP NOW</Button>
      </div>


      <div className=" w-full min-h-screen flex justify-center gap-1.5  my-20">
        <div className="w-1/2 border border-amber-400 flex flex-col items-center justify-center gap-1 ">
          <H1>Men's Fashion</H1>
          <p>Premium thrift picks for everyday style.</p>
          <Button>SHOP NOW</Button>
        </div>
        <div className="w-1/2 border border-amber-400 flex flex-col items-center justify-center gap-1">
          <H1>Women's Fashion</H1>
          <p>Chic, bold & sustainable looks.</p>
          <Button>SHOP NOW</Button>
        </div>
      </div>

      <div className=" w-full min-h-screen border border-amber-400 flex flex-col items-center my-15">
        <H1>Fresh Thrift Finds</H1>
        <div className="w-[35rem] border border-amber-400">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum illo
          iusto quae, aspernatur dignissimos autem, mollitia corrupti rerum
          voluptatem, inventore nam eius. Magni voluptate hic cumque, tempora
          quaerat perspiciatis quis?
        </div>
      </div>

      <div className=" w-full min-h-120 border border-amber-400 flex flex-col items-center my-40">
        <H1>Why Thrift With Us</H1>
      </div>

      <div className="w-full min-h-screen border border-amber-400 flex flex-col  p-20 gap-1 items-center ">
        <div>
          <div className="w-120 min-h-120 border border-amber-400 flex flex-col justify-center  gap-6">
            <h5 className="font-light text-gray-400 text-xl">
              DENIM COLLECTION
            </h5>
            <h1 className=" text-7xl">The casual selection.</h1>
            <p className="font-light text-gray-400 text-xl">
              Experience premium craftsmanship with our carefully designed denim
              collection — where comfort meets sophistication.
            </p>
            <div className="flex gap-1.5">
              <h1 className="font-bold text-3xl">Shop Collection</h1>
              <DynamicIcon name="move-right" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 min-h-90 w-5xl mb-40">
          <div className="border border-amber-400 flex items-end justify-center">
            <H1>Caps</H1>
            <DynamicIcon name="move-right" />
          </div>
          <div className=" border border-amber-400 flex items-end justify-center gap-1.5">
            <H1>Hoodie</H1>
            <DynamicIcon name="move-right" />
          </div>
          <div className=" border border-amber-400 flex items-end justify-center">
            <H1>T-shirts</H1>
            <DynamicIcon name="move-right" />
          </div>
        </div>
      </div>

      <div className=" w-full min-h-120 border border-amber-400 rounded-4xl flex items-center justify-center p-20 mb-30">
        <div className=" w-140 h-50 border border-amber-400 rounded-xl flex flex-col items-center justify-center ">
          <h1 className="font-mono text-2xl">Fashion with a Second Life</h1>
          <p className="text-sm">
            Every purchase reduces fashion waste and promotes conscious
            shopping.Together,we make style sustainable.
          </p>
          <Button>Learn More</Button>
        </div>
      </div>

      <div className=" w-full min-h-120 border border-amber-400 rounded-4xl flex items-center justify-evenly p-20 gap-20">
        <div className="flex  flex-col gap-4">
          <h1 className="font-extrabold text-5xl ">Join the Thrift Club</h1>
          <p>
            Be the first to know about fresh drops, exclusive deals & limited
            pieces.
          </p>

          <div className=" flex gap-2">
            <CustomInput
              type="text"
              name="name"
              placeholder="Your Name"
              className="min-w-40 h-10 outline-none border border-mauve-200 p-3"
            />
            <CustomInput
              type="email"
              name="email"
              placeholder="Your Email Address"
              className="min-w-40 h-10 outline-none border border-mauve-200 p-3"
            />
            <DynamicIcon
              name="send"
              size={2}
              className="min-w-20 min-h-10 outline-none border border-mauve-200"
            />
          </div>
        </div>

        <div className="max-w-120 grid grid-cols-2 gap-14">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <h1 className="font-bold text-xl">Store Location:</h1>
              <p className="text-gray-400">
                First Floor, 154/1, Saraswati Vihar, Dhakoli, Zirakpur, Punjab
                160104
              </p>
            </div>
            <div>
              <h1 className="font-bold text-xl">Phone:</h1>
              <p className="text-gray-400">07986729527</p>
            </div>
            <div>
              <h1 className="font-bold text-xl">Office Location:</h1>
              <p className="text-gray-400">
                Saraswati Vihar, Dhakoli, Zirakpur, Punjab
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div>
              <h1 className="font-bold text-xl">Work Hours:</h1>
              <p className="text-gray-400">
                Monday – Sunday : 9 AM – 5 PM Online shopping available 24/7
              </p>
            </div>
            <div>
              <h1 className="font-bold text-xl">Email:</h1>
              <p className="text-gray-400">thriftdakaits@gmail.comn</p>
            </div>
            <div>
              <h1 className="font-bold text-xl">Social Media:</h1>
              <p className="text-gray-400">Facebook, Instagram, Freeup</p>
            </div>
          </div>
        </div>
      </div>

      <footer>
        <div className="w-full min-h-120 border border-amber-400 flex items-center justify-evenly p-20 gap-20 bg-yellow-300/30"></div>
      </footer>
    </>
  );
}

export default Home;

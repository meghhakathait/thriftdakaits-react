import Button from "../components/form/Button";
import CustomInput from "../components/form/CustomInput";
import { DynamicIcon } from "lucide-react/dynamic";
import bg from "../assets/img/bg/bg1.jpeg";
import men from "../assets/img/men/men (2).jpg";
import men1 from "../assets/img/men/men (7).jpg";
import women from "../assets/img/women/women (5).jpg";
import f1 from "../assets/img/service/f1.png";
import f2 from "../assets/img/service/f2.png";
import f3 from "../assets/img/service/f3.png";
import f4 from "../assets/img/service/f4.png";
import f5 from "../assets/img/service/f5.png";
import cap from "../assets/img/cap/cap (4).jpg";
import hoddie from "../assets/img/hoodie/hoodie (5).jpg";
import tshirt from "../assets/img/tshirt/tshirt.jpg";
import { Link } from "react-router";
import logo from "../assets/img/logo.png";

function Home() {
  // const [products, setProducts] = useState([]);
  // const getProducts = async () => {
  //   const response = await fetch("https://fakestoreapi.com/products", {
  //     method: "GET",
  //   });
  //   console.log(response);

  //   const data = await response.json();
  //   console.log(data);
  //   setProducts(data);
  // };
  // getProducts();

  return (
    <>
      <div className="relative w-full mb-30 font-dm">
        <img
          src={bg}
          alt="home"
          className="w-full max-h-180 object-cover object-[75%_5%] "
        />

        <div className="absolute inset-0 w-full  bg-black/40 p-18 flex flex-col items-start justify-center   ">
          <h1 className="font-extrabold text-6xl mb-9 text-[#DCE3D5]  ">
            Flat 20% Off on First Order
          </h1>
          <h3 className="font-semibold text-4xl mb-9  text-[#daf3c9]">
            Give Clothes A Second Chance
          </h3>
          <h5 className="font-medium text-2xl mb-9 text-[#ced48f] ">
            Premium thrift finds starting at affordable prices.
          </h5>
          <Button>SHOP NOW</Button>
        </div>
      </div>

      <div className=" w-full flex justify-center gap-1.5 px-20 font-dm">
        <div className="relative h-screen w-1/2">
          <img
            src={men}
            alt="home"
            className="object-cover object-[5%_95%] h-screen w-full"
          />
          <div className="absolute inset-0 bg-black/50 border flex flex-col items-center justify-center gap-1 ">
            <h1 className="font-extrabold text-6xl mb-9 text-[#DCE3D5]">
              Men's Fashion
            </h1>
            <p className="font-medium text-xl mb-9 text-[#DCE3D5]">
              Premium thrift picks for everyday style.
            </p>
            <Button>SHOP NOW</Button>
          </div>
        </div>

        <div className="relative h-screen w-1/2">
          <img
            src={women}
            alt="home"
            className="object-cover object-[5%_95%] h-screen w-full"
          />
          <div className="absolute inset-0 bg-black/50 border flex flex-col items-center justify-center gap-1 ">
            <h1 className="font-extrabold text-6xl mb-9 text-[#DCE3D5]">
              Women's Fashion
            </h1>
            <p className="font-medium text-xl mb-9 text-[#DCE3D5]">
              Chic, bold & sustainable looks.
            </p>
            <Button>SHOP NOW</Button>
          </div>
        </div>
      </div>

      <div className=" w-full min-h-screen border  border-amber-400 flex flex-col items-center my-25 font-dm">
        <h1 className="font-extrabold text-6xl mb-9 text-[#45513D]">
          Fresh Thrift Finds
        </h1>
        <div className="w-[35rem] h-100 border border-amber-400">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos
          itaque similique natus, culpa placeat voluptates dolorum laudantium
          architecto odit deleniti. Assumenda, ullam ex.
          {/* <NewArrivals products={products} /> */}
        </div>
      </div>

      <div className=" w-full min-h-150 flex flex-col items-center my-20 font-dm ">
        <h1 className="font-extrabold text-6xl mb-9 text-[#45513D]">
          Why Thrift With Us
        </h1>
        <div className="grid grid-cols-5 w-full  gap-10 my-15 px-30 min-h-60 ">
          <div className="relative bg-yellow-50 rounded shadow-xl/20 text-[#45513D]">
            <img
              src={f1}
              alt="home"
              className=" object-scale-down w-full z-20"
            />
            <div className=" absolute inset-0 border border-yellow-200 flex items-end justify-center rounded-sm ">
              <h1 className="font-extrabold text-xl mb-9  text-[#45513D]">
                Free Shipping
              </h1>
            </div>
          </div>

          <div className="relative bg-yellow-50 rounded shadow-xl/20">
            <img
              src={f2}
              alt="home"
              className=" object-scale-down w-full z-20"
            />
            <div className=" absolute inset-0 border border-yellow-200 flex items-end justify-center rounded-sm ">
              <h1 className="font-extrabold text-xl mb-9  text-[#45513D]">
                Order Now
              </h1>
            </div>
          </div>

          <div className="relative bg-yellow-50 rounded shadow-xl/20">
            <img
              src={f3}
              alt="home"
              className=" object-scale-down w-full z-20"
            />
            <div className=" absolute inset-0 border border-yellow-200 flex items-end justify-center rounded-sm ">
              <h1 className="font-extrabold text-xl mb-9  text-[#45513D]">
                Save Money
              </h1>
            </div>
          </div>

          <div className="relative bg-yellow-50 rounded shadow-xl/20">
            <img
              src={f4}
              alt="home"
              className=" object-scale-down w-full z-20"
            />
            <div className=" absolute inset-0 border border-yellow-200 flex items-end justify-center rounded-sm ">
              <h1 className="font-extrabold text-xl mb-9  text-[#45513D]">
                Happy Sell
              </h1>
            </div>
          </div>

          <div className="relative bg-yellow-50 rounded shadow-xl/20">
            <img
              src={f5}
              alt="home"
              className=" object-scale-down w-full z-20"
            />
            <div className=" absolute inset-0 border border-yellow-200 flex items-end justify-center rounded-sm ">
              <h1 className="font-extrabold text-xl mb-9  text-[#45513D]">
                24/7 Support
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full min-h-screen flex flex-col p-20 gap-1 items-center font-dm">
        <div className="relative ">
          <img
            src={men1}
            alt="home"
            className="h-180 w-340 object-cover object-[75%_5%] "
          />

          <div className="absolute inset-0 left-0 min-h-120 flex flex-col justify-center items-end ">
            <div className="px-20 pl-170 flex flex-col gap-8">
              <h5 className="font-light text-gray-400 text-2xl">
                DENIM COLLECTION
              </h5>
              <h1 className="font-semibold text-8xl text-[#45513D]">The casual selection.</h1>
              <p className="font-light text-[#68695D] text-2xl">
                Experience premium craftsmanship with our carefully designed
                denim collection — where comfort meets sophistication.
              </p>
              <div className="flex gap-1.5">
                <h1 className="font-bold text-3xl text-[#45513D]">Shop Collection</h1>
                <DynamicIcon name="move-right" className="m-2" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 max-w-340 mb-40 gap-3 font-dm ">
          <div className="relative bg-yellow-50 rounded shadow-xl/20 ">
            <img src={cap} alt="home" className="  min-h-120 object-cover" />
            <div className=" absolute inset-0 flex items-end justify-center rounded-sm text-[#f2f7cf] py-6">
              <h1 className="text-6xl px-3">Caps</h1>
              <DynamicIcon name="move-right" size={40} />
            </div>
          </div>

          <div className="relative bg-yellow-50 rounded shadow-xl/20 ">
            <img
              src={hoddie}
              alt="home"
              className="w-full h-120 object-cover"
            />
            <div className=" absolute inset-0 flex items-end justify-center rounded-sm text-[#f2f7cf] py-6">
              <h1 className="text-6xl px-3">Hoodie</h1>
              <DynamicIcon name="move-right" size={40} />
            </div>
          </div>
          <div className="relative bg-yellow-50 rounded shadow-xl/20 ">
            <img src={tshirt} alt="home" className="min-h-120 object-cover" />
            <div className=" absolute inset-0 flex items-end justify-center rounded-sm text-[#f2f7cf] py-6">
              <h1 className="text-6xl px-3 ">T-shirts</h1>
              <DynamicIcon name="move-right" size={40} />
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full h-full mb-30 font-dm">
        <img
          src={bg}
          alt="home"
          className="w-full max-h-160 object-cover object-[75%_5%]  rounded-4xl"
        />
        <div className="absolute inset-0 bg-black/40 w-full min-h-160 rounded-4xl  flex items-center justify-center p-20 mb-30 ">
          <div className=" bg-[#e5f1d7] max-w-170 min-h-60 rounded-xl flex flex-col items-center justify-center gap-5">
            <h1 className="font-mono text-2xl">Fashion with a Second Life</h1>
            <p className="text-md font-mono text-center">
              Every purchase reduces fashion waste and promotes conscious
              shopping.Together,we make style sustainable.
            </p>
            <Button>Learn More</Button>
          </div>
        </div>
      </div>

      <hr className=" border-0 border-t-4 border-dotted border-gray-300" />
      <div className=" w-full min-h-120 rounded-4xl flex items-center justify-evenly p-20 gap-20 ">
        <div className="flex  flex-col gap-4">
          <h1 className="font-extrabold text-6xl text-[#45513D]">
            Join the Thrift Club
          </h1>
          <p className="font-medium text-xl text-[#7d9170]">
            Be the first to know about fresh drops, exclusive deals & limited
            pieces.
          </p>

          <div className=" flex gap-2">
            <CustomInput
              type="text"
              name="name"
              placeholder="Your Name"
              className="min-w-40 h-10 outline-none border border-mauve-500 px-8 py-6"
            />
            <CustomInput
              type="email"
              name="email"
              placeholder="Your Email Address"
              className="min-w-40 h-10 outline-none border border-mauve-500 px-8 py-6"
            />
            <button className="min-w-20 min-h-10 outline-none border border-mauve-500 px-5 bg-[#F5F3EA]">
              <DynamicIcon name="send" size={30} className=" bg-[#F5F3EA]" />
            </button>
          </div>
        </div>

        <div className="max-w-140 grid grid-cols-2 gap-14 text-xl">
          <div className="flex flex-col gap-5 text-[#636b07]">
            <div className="flex flex-col gap-1.5 ">
              <h1 className="font-bold text-2xl">Store Location:</h1>
              <p className="text-gray-400 ">
                First Floor, 154/1, Saraswati Vihar, Dhakoli, Zirakpur, Punjab
                160104
              </p>
            </div>
            <div>
              <h1 className="font-bold text-2xl">Phone:</h1>
              <p className="text-gray-400">07986729527</p>
            </div>
            <div>
              <h1 className="font-bold text-2xl">Office Location:</h1>
              <p className="text-gray-400">
                Saraswati Vihar, Dhakoli, Zirakpur, Punjab
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-5 text-[#636b07]">
            <div>
              <h1 className="font-bold text-2xl">Work Hours:</h1>
              <p className="text-gray-400">
                Monday – Sunday : 9 AM – 5 PM Online shopping available 24/7
              </p>
            </div>
            <div>
              <h1 className="font-bold text-2xl">Email:</h1>
              <p className="text-gray-400">thriftdakaits@gmail.comn</p>
            </div>
            <div>
              <h1 className="font-bold text-2xl">Social Media:</h1>
              <p className="text-gray-400">Facebook, Instagram, Freeup</p>
            </div>
          </div>
        </div>
      </div>

      <footer className="w-full bg-[#45513D] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Footer columns */}
          <div className="grid grid-cols-5 gap-10">
            {/* Address */}
            <div className="flex flex-col gap-4">
              <Link to="/">
                <img src={logo} alt="Thrift Store" className="w-40 h-auto" />
              </Link>

              <p>
                First Floor, 154/1, Saraswati Vihar, Dhakoli, Zirakpur, Punjab
                160104
              </p>

              <p>thriftdakaits@gmail.com</p>
              <p>07986729527</p>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col gap-3 py-16">
              <h3 className="font-bold text-2xl mb-2">Quick Links</h3>

              <Link to="/">Home</Link>
              <Link to="/shop">Shop</Link>
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact Us</Link>
            </div>

            {/* Categories */}
            <div className="flex flex-col gap-3 py-16">
              <h3 className="font-bold text-2xl mb-2">Categories</h3>

              <Link to="/shop?category=men">Men</Link>
              <Link to="/shop?category=women">Women</Link>
              <Link to="/shop?category=denim">Denim</Link>
              <Link to="/shop?category=caps">Caps</Link>
              <Link to="/shop?category=hoodie">Hoodies</Link>
              <Link to="/shop?category=oversized">Oversized</Link>
              <Link to="/shop?category=biker-jackets">Biker Jackets</Link>
            </div>

            {/* Help */}
            <div className="flex flex-col gap-3 py-16">
              <h3 className="font-bold text-2xl mb-2">Help & Info</h3>

              <Link to="/faqs">FAQs</Link>
              <Link to="/shipping">Shipping & Delivery</Link>
              <Link to="/returns">Returns & Exchange</Link>
              <Link to="/payment-info">Payment Info</Link>
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms">Terms & Conditions</Link>
            </div>

            <div className="links py-16 ">
              <h3 className="font-bold text-2xl mb-2">Follow Us</h3>
              <a href="https://www.bing.com/ck/a?!&&p=9fc0a33e652750bb576d032b9bfca495ee017d63254947fd2bfe251996d3bd07JmltdHM9MTc3MjMyMzIwMA&ptn=3&ver=2&hsh=4&fclid=3b07bc0e-90e9-618c-0ea3-a9e0911b60ce&psq=thrift+dakaits+web+whatsapp&u=a1aHR0cHM6Ly93d3cuZmFjZWJvb2suY29tL3Blb3BsZS9UaHJpZnQtRGFrYWl0cy82MTU3MTY2OTExMzU0NS8">
                <i className="bi bi-facebook text-2xl p-3"></i>
              </a>

              <a
                icon="instagram"
                to="https://www.bing.com/ck/a?!&&p=c435da7c0a4ec27da076f4fee14c8f939310a016f5986c53bf00e6efb805b363JmltdHM9MTc3MjMyMzIwMA&ptn=3&ver=2&hsh=4&fclid=3b07bc0e-90e9-618c-0ea3-a9e0911b60ce&psq=thrift+dakaits&u=a1aHR0cHM6Ly93d3cuaW5zdGFncmFtLmNvbS90aHJpZnRfZGFrYWl0cy8"
              >
                <i className="bi bi-instagram text-2xl pr-3"></i>
              </a>
              <a
                icon="whatsapp"
                to="https://whatsapp.com/channel/0029Vb9I03hLtOjF1iGNjE20"
              >
                <i className="bi bi-whatsapp text-2xl"></i>
              </a>
            </div>
          </div>

          {/* Bottom section */}
          <div className="border-t border-gray-300 mt-12 pt-6 text-center">
            <p className="text-sm text-gray-600">
              © 2026 THRIFT DAKAITS. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Home;

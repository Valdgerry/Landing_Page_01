import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center ">
      <div
        className=" h-auto py-20 w-full bg-cover bg-center pt-[8%] text-[#ECECEC] "
        style={{ backgroundImage: "url('/Hero Stack.png')" }}
      >
        <div className=" w-full flex flex-col items-center justify-center px-[15%] ">
          <button
            className="rounded-full border-[1px] flex items-center justify-center px-5 py-2 hover:bg-[#ECECEC5a] hover:text-[#ffffff] hover:font-medium transition-all duration-300  "
            style={{ borderColor: "rgba(236, 236, 236, 0.3)" }}
          >
            We just raised $20M in Series B. Learn more
          </button>
          <div
            className="mt-15 flex flex-col text-center text-7xl font-medium 
              bg-gradient-to-r bg-clip-text text-transparent "
            style={{
              backgroundImage:
                "linear-gradient(165deg , rgba(255,255,255,1) 0%, rgba(255,255,255,0.1) 100%)",
            }}
          >
            <p className="">Modern analytics</p>
            <p className="">for the modern world</p>
          </div>
          <div className=" mt-8 flex flex-col gap-2 items-center justify-center text-center ">
            <p className="  text-[#ECECEC] opacity-50">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
            <p className=" text-[#ECECEC] opacity-50">
              Suspendisse varius enim in eros elementum tristique.
            </p>
          </div>
          <div className="flex mt-8 justify-center items-center gap-4">
            <button className=" flex py-1 px-4 items-center justify-center border-1 rounded-full hover:bg-[#ECECEC] hover:text-[#0b0121] transition-all duration-600 ">
              Download the app
            </button>
            <button className=" flex py-1 px-4 items-center justify-center border-1 rounded-full hover:bg-[#ECECEC] hover:text-[#0b0121] transition-all duration-600 ">
              Talk to an expert
            </button>
          </div>
        </div>
        <div className=" w-full mt-25 flex items-center justify-center  ">
          <img src="/Image Wrapper.png" alt="" />
        </div>
      </div>
      <div
        className="h-auto flex flex-col items-center justify-center gap-10  py-20 w-full bg-cover bg-center pt-[8%] text-[#ECECEC]"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(25,7,35,1), rgba(11,1,33,1)), url('/Hero Stack.png')",
        }}
      >
        <p>
          Trusted by teams at over 1,000 of the world’s leading organizations
        </p>
        <img src="/Logos.png" alt="" />
      </div>
      <div className=" mt-15 w-[35%] flex flex-col gap-10 items-center justify-center  text-center ">
        <p className=" text-5xl font-medium  ">
          Features that work for your future.
        </p>
        <p className=" ">
          Check out our amazing features and experience the power of Vaultflow
          for yourself.
        </p>
      </div>
      <div className=" w-full px-40 flex flex-col items-center justify-center gap-10">
        <div className=" w-full mt-30   flex items-center justify-center gap-15">
          <div
            className=" w-1/2 p-10  border-t-[2px] border-[#c0bbbb5d]  shadow-[0px_-5px_12px_0px_rgba(107,114,128,0.6)] rounded-3xl flex flex-col items-start justify-center gap-4 bg-cover bg-center hover:-translate-y-2  hover:shadow-[0px_-5px_17px_0px_rgba(107,114,128,0.4)] transition-all duration-300"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgba(22,7,42,1), rgba(11,1,33,1)), url('/Hero Stack.png')",
            }}
          >
            <img
              src="Icon Image 1.png"
              alt=""
              className="shadow-2xl shadow-[#703CE1] "
            />
            <p className=" font-medium text-2xl ">Analytics Dashboard</p>
            <p className=" text-sm ">
              Our Analytics Dashboard provides a clear and intuitive interface
              for you to easily analyze your data. From customizable graphs to
              real-time data updates, our dashboard offers everything you need
              to gain valuable insights.
            </p>
            <button className=" font-medium hover:underline ">
              View dashboard
            </button>
          </div>
          <div
            className=" w-1/2 border-0 p-10  border-t-[2px] border-[#c0bbbb5d]  shadow-[0px_-5px_12px_0px_rgba(107,114,128,0.6)] rounded-3xl flex flex-col items-start justify-center gap-4 bg-cover bg-center hover:-translate-y-2  hover:shadow-[0px_-5px_17px_0px_rgba(107,114,128,0.4)] transition-all duration-300"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgba(22,7,42,1), rgba(11,1,33,1)), url('/Hero Stack.png')",
            }}
          >
            <img
              src="Icon Image 2.png"
              alt=""
              className="shadow-2xl shadow-[#9525C9]"
            />
            <p className=" font-medium text-2xl ">Digital Credit Tokens</p>
            <p className=" text-sm ">
              Reward your customers and incentivize engagement with our
              innovative digital credit tokens. Our tokens can be customized to
              match your branding, and are a flexible and scalable way to drive
              customer loyalty and encourage repeat business.
            </p>
            <button className=" font-medium hover:underline ">
              View tokens
            </button>
          </div>
        </div>
        <div
          className=" w-full mt-30  p-10 border-t-[2px] border-[#c0bbbb5d]  shadow-[0px_-5px_12px_0px_rgba(107,114,128,0.6)] rounded-3xl  flex items-center justify-center gap-15 hover:-translate-y-2  hover:shadow-[0px_-5px_17px_0px_rgba(107,114,128,0.4)] transition-all duration-300 "
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(22,7,42,1), rgba(11,1,33,1)), url('/Hero Stack.png')",
          }}
        >
          <div className=" w-1/2  flex flex-col items-start justify-center gap-4 ">
            <img
              src="Icon Image 3.png"
              alt=""
              className="shadow-2xl shadow-[#CC34B0]"
            />
            <p className=" font-medium text-2xl ">Code collaboration</p>
            <p className=" text-sm ">
              Our advanced code synchronization technology ensures that your
              data is always up-to-date and accurate, no matter where it's
              coming from. Whether you're integrating data from multiple sources
              or working with a team of developers, our synchronization
              technology makes it easy to collaborate and ensure that your data
              is consistent and reliable.
            </p>
            <button className=" font-medium hover:underline ">
              View code collaboration
            </button>
          </div>
          <div className=" w-1/2 border-0 p-10 flex flex-col items-start justify-center gap-4 ">
            <img
              src="Terminal Screenshot.png"
              alt=""
              className="border-t-[2px] border-[#c0bbbb5d]  shadow-[0px_-5px_12px_0px_rgba(107,114,128,0.6)] "
            />
          </div>
        </div>
        <div
          className=" w-full p-[5%] mt-15  border-t-[2px] border-[#c0bbbb5d]  shadow-[0px_-5px_12px_0px_rgba(107,114,128,0.6)]  rounded-3xl  flex flex-col gap-5 items-center justify-center text-center text-sm "
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(22,7,42,1), rgba(11,1,33,1)), url('/Hero Stack.png')",
          }}
        >
          <div>
            <p className=" font-medium text-6xl ">Our powerful analytics</p>
            <p className="font-medium text-6xl">
              provides invaluable insights.
            </p>
          </div>
          <p className=" mx-13 ">
            Unlock the power of data with our cutting-edge analytics product.
            Get instant insights with our user-friendly Analytics Dashboard, and
            take advantage of our innovative digital credit tokens to reward
            your customers and incentivize engagement.
          </p>
          <button className=" flex py-1 px-4 items-center justify-center border-1 rounded-full hover:bg-[#ECECEC] hover:text-[#0b0121] transition-all duration-300 ">
            Download the app
          </button>
        </div>
      </div>
      <div className=" w-full mt-35 pb-15 px-45 flex items-center justify-center text-xs gap-5">
        <div className=" w-full flex flex-col items-start justify-center gap-3">
          <div className=" flex flex-col gap-2 items-start ">
            <p className=" font-medium text-lg ">Contact</p>
            <div>
              <p>Work inquires: work@vaultflow.com</p>
              <p>PR and speaking: press@vaultflow.com</p>
              <p>New business: newbusiness@vaultflow.com</p>
            </div>
          </div>
          <div className=" flex flex-col gap-2 items-start ">
            <p className=" font-medium text-lg ">Careers</p>
            <div>
              <p>Careers@vaultflow.com</p>
            </div>
            <p className=" mt-3 opacity-50 ">Careers@vaultflow.com</p>
          </div>
        </div>
        <div className=" w-full flex flex-col items-start justify-center gap-3 ">
          <div className=" flex flex-col gap-2 items-start ">
            <p className=" font-medium text-lg ">Addresse</p>
            <div>
              <p>398 11th Street, Floor 2</p>
              <p>San Francisco, CA 94103</p>
            </div>
          </div>
          <div className=" mt-10  flex flex-col gap-2 items-start ">
            <p className=" font-medium text-lg ">Social</p>
            <div>
              <p>Twitter</p>
              <p>Instagram</p>
              <p>Tik Tok</p>
            </div>
          </div>
        </div>
        <div className="flex w-full h-[200px] items-end justify-end  ">
          <img src="/Logo.svg" alt="" />
        </div>
      </div>
    </div>
  );
}

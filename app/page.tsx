import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { BsTypescript } from "react-icons/bs";
import { FaReact } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { RiNextjsFill } from "react-icons/ri";
import { FaFolder } from "react-icons/fa6";
import { FaTasks } from "react-icons/fa";
import { FaAddressBook } from "react-icons/fa";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-[#070B14] h-full pb-10">
      <div className="md:flex md:justify-between max-md:flex-row md:items-center">
        <div className="px-4 flex space-x-0.5    py-6">
          <img width={25} src="/devspace.png" />
          <h1 className="text-xl text-white font-bold">
            DevSpace
          </h1>
        </div>
        <div className="space-x-3 max-sm:pl-5  md:pr-5">
          <Link
            href="/login"
            className="text-white rounded-sm text-sm border bg-black border-gray-600 px-3 py-2.5">Log in
          </Link>
          <button className="bg-sky-600 text-sm text-white rounded-md py-2.5 px-4">Get Start</button>
        </div>
      </div>
      <div className="xl:flex max-xl:items-center max-xl:flex max-xl:flex-col xl:justify-between">
        <div className="space-y-3 max-xl:flex-row max-xl:justify-center max-xl:items-center pl-5 pt-15">
          <h1 className="text-white text-4xl ">Manage your </h1>
          <h1 className="text-white text-4xl ">developer journey</h1>
          <h2 className="text-fuchsia-700 text-4xl  ">in one place.</h2>
          <p className="text-gray-400 sm:w-80 pt-3">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Numquam ullam nesciunt nam quis incidunt enim adipisci doloribus perspiciatis.</p>
          <div className="space-x-3 max-sm:flex max-sm:flex-col max-sm:justify-center max-sm:items-center max-sm:space-y-4  pt-5">
            <button className="bg-sky-600 max-sm:w-50 max-sm:h-11 text-sm text-white rounded-md py-3 px-3">Get Start for free</button>
            <button className="text-white max-sm:w-50 max-sm:h-11 text-sm border rounded-sm bg-black border-gray-600 max-sm:mr-2.5 px-5 py-3">Learn more

            </button>

          </div>
        </div>
        <div>
          <img src="/GitHub Neon Dashboard Hub.png" className="mr-5 border-none mt-10 " width={750} height={400} alt="" />
        </div>
      </div>
      <div>
        <p className="text-gray-400 text-center text-sm pt-10">TRUSTED BY DEVELOPERS USING</p>
      </div>
      <div className="xl:flex max-xl:justify-center max-xl:items-center max-xl:flex max-xl:flex-col space-y-2
      \
        max-xl:justify xl:justify-center xl:space-x-25 pt-5 ">
        <div className="flex space-x-1">
          <FaGithub className="text-gray-400 text-2xl" />
          <p className="text-lg text-gray-400">GitHub</p>
        </div>
        <div className="flex space-x-1">
          <RiNextjsFill className="text-gray-400 text-2xl" />
          <p className="text-lg text-gray-400">Next</p>
          <p className="text-gray-400 text-sm pt-1">.js</p>
        </div>

        <div className="flex space-x-1">
          <BsTypescript className="text-gray-400 text-2xl" />
          <p className="text-lg text-gray-400">TypeScript</p>
        </div>
        <div className="flex space-x-1">
          <FaReact className="text-gray-400 text-2xl" />
          <p className="text-lg text-gray-400">React</p>
        </div>
        <div className="flex space-x-1">
          <RiTailwindCssFill className="text-gray-400 text-2xl" />
          <p className="text-lg text-gray-400">Tailwind CSS</p>
        </div>
      </div>
      <div>
        <p className="text-blue-600 text-center pt-20 text-sm">TEATURES</p>
        <h1 className="text-white text-xl text-center pt-2">Everything you need to ship more</h1>
        <p className="text-gray-400 text-sm text-center max-sm:px-2 pt-2">powerful feachers to help you trak and grow</p>
      </div>
      <div className="lg:flex max-lg:flex max-lg:flex-col max-lg:items-center max-lg:justify-center max-lg:space-y-3 lg:justify-around  pt-8">
        <div className="bg-[#0f172a] w-60  text-center pt-6 h-50 rounded-xl p-3 space-y-4">
          <div className="flex items-center justify-center">
            <div className="h-9 w-9 bg-blue-800 rounded-md  flex items-center justify-center">
              <FaGithub className="text-white   items-center " />
            </div>
          </div>
          <h1 className="text-white">GitHub Integration</h1>
          <p className="text-gray-400 text-xs ">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Facere?</p>
        </div>

        <div className="bg-[#0f172a] w-60  text-center pt-6 h-50 rounded-xl p-3 space-y-4">
          <div className="flex items-center justify-center">
            <div className="h-9 w-9 bg-green-700 rounded-md  flex items-center justify-center">
              <FaFolder className="text-white   items-center " />
            </div>
          </div>
          <h1 className="text-white">Project Management</h1>
          <p className="text-gray-400 text-xs ">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Facere?</p>
        </div>

        <div className="bg-[#0f172a] w-60  text-center pt-6 h-50 rounded-xl p-3 space-y-4">
          <div className="flex items-center justify-center">
            <div className="h-9 w-9 bg-yellow-600 rounded-md  flex items-center justify-center">
              <FaAddressBook className="text-white   items-center " />
            </div>
          </div>
          <h1 className="text-white">skills & profile</h1>
          <p className="text-gray-400 text-xs ">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Facere?</p>
        </div>

        <div className="bg-[#0f172a] w-60  text-center pt-6 h-50 rounded-xl p-3 space-y-4">
          <div className="flex items-center justify-center">
            <div className="h-9 w-9 bg-blue-600 rounded-md  flex items-center justify-center">
              <FaTasks className="text-white   items-center " />
            </div>
          </div>
          <h1 className="text-white">Tasks & productivity</h1>
          <p className="text-gray-400 text-xs ">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Facere?</p>
        </div>

      </div>
      <div>
        <img src="/IMG_1195.jpeg" className="px-10 rounded-xl max-md:hidden pt-10 w-full h-auto max-w-full object-contain" alt="DevSpace CTA"
          width={2048}
          height={1024}
        />
      </div>
      <hr className="bg-[#333] h-0.5 mx-10 border-none mt-10" />
      <div>
        <Footer />

      </div>


    </div>
  );

}

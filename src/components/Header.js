"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useSelector } from "react-redux"
import { ToastContainer } from "react-toastify"
import { AiOutlineUser } from "react-icons/ai"
import { HiOutlineMenuAlt3 } from "react-icons/hi"
import { ShoppingCart } from "lucide-react"

const Header = () => {
  const router = useRouter()
  const [menu, setMenu] = useState(false)

  const productData = useSelector((state) => state.bazar.product)
  const userInfo = useSelector((state) => state.bazar.userInfo)

  const handleNavigate = () => router.push("/")
  const handleNavigateCart = () => {
    setMenu(false)
    router.push("/cart")
  }

  const NavItems = () => (
    <>
      <li className="hover:text-gray-600 transition-colors">
        <Link href="/">Home</Link>
      </li>
      {userInfo?.name && <li className="text-blue-600 font-medium">{userInfo.name}</li>}
      <li>
        <Link href="/login">
          <AiOutlineUser className="w-6 h-6 border border-black rounded-full" />
        </Link>
      </li>
      <li className="relative cursor-pointer" onClick={handleNavigateCart}>
        <ShoppingCart className="w-7 h-7" />
        {productData?.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {productData.length}
          </span>
        )}
      </li>
    </>
  )

  return (
    <header className="fixed w-full z-50 bg-white shadow-md top-0 left-0 right-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <figure className="w-36 sm:w-44">
            <div onClick={handleNavigate} className="cursor-pointer font-bold text-xl text-blue-600">
              ShareRent
            </div>
          </figure>
          <nav className="hidden md:block">
            <ul className="flex items-center space-x-8">
              <NavItems />
            </ul>
          </nav>
          <button className="md:hidden" onClick={() => setMenu(!menu)}>
            <HiOutlineMenuAlt3 className="h-6 w-6" />
          </button>
        </div>
      </div>
      {menu && (
        <nav className="md:hidden bg-white border-t">
          <ul className="flex flex-col items-center space-y-4 py-4">
            <NavItems />
          </ul>
        </nav>
      )}
      <ToastContainer
        position="top-left"
        autoClose={2000}
        hideProgressBar={false}
        closeOnClick
        rtl={false}
        draggable
        theme="dark"
        newestOnTop={false}
      />
    </header>
  )
}

export default Header

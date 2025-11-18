
export default function Navbar() {
  return (
<>
      <nav className="bg-gray-200 shadow-sm px-5">
        <div className="flex justify-between items-center">
          <a className="cursor-pointer">
            <span className="text-3xl text-red-700 font-bold inline-block hover:animate-spin cursor-pointer">N</span>
          </a>
          <div className="flex">
            <button className="flex items-center px-4 py-3 text-sm transition-colors hover:text-gray-700 hover:bg-gray-50 font-bold">
              Accueil
            </button>
            <button className="flex items-center px-4 py-3 text-sm transition-colors hover:text-gray-700 hover:bg-gray-50 font-bold">
              Films
            </button>
          </div>
          
        </div>
      </nav>
</>
)
}
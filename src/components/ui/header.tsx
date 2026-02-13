export default function Header(){
    return(
        <header className="flex">
          <h1 className="text-6xl md:text-xl font-black m-0 flex items-center justify-center gap-2 bg-linear-to-br from-white to-gray-100 bg-clip-text text-transparent drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]">
            <span className="">♔</span>
            <span>Chess</span>
            <span className="bg-linear-to-br from-yellow-400 to-yellow-300 bg-clip-text text-transparent">Custom</span>
          </h1>
        </header>
    )
}
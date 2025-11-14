
const HeaderComponent = () => {
    return (
        <div className="flex items-center justify-between flex-wrap w-full sticky top-0 z-10 py-4 font-semibold text-white bg-[#26273b] md:bg-[#141526]">
            <div className="shrink-0 ml-6">
                <span className="text-3xl">SPEEDTEST</span>
            </div>

            <button id="nav-toggle" className="md:hidden p-2 mr-4 ml-6" >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
            </button>
            <div id="nav-content" className="pl-6 w-full md:w-auto hidden md:block">
                <ul className="md:flex justify-around">
                    {['English','Apps','Learn','Data','About'].map((items)=> (
                <li className="mr-6 p-1 hover:text-blue-500"><a href="">{items}</a></li>
                    ))}
               
                <li className="mr-6 p-1 hover:text-blue-500"><a href="">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
                    </svg>
                </a></li>
                <li className="mr-6 p-1 hover:text-blue-500"><a href="">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                    </svg>
                </a></li>
            </ul>
            </div>
            
        </div>
    )
}

export default HeaderComponent

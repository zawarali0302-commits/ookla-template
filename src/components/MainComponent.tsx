
const MainComponent = () => {
    return (
        <div className="flex min-h-screen md:items-center justify-center bg-[#26273b] md:bg-[#141526] text-white">
            <div className="flex flex-col p-1 items-center w-full gap-2 md:hidden">
                <div className="flex font-bold gap-2">
                    <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="teal" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m9 12.75 3 3m0 0 3-3m-3 3v-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                    </span>DOWNLOAD<span className="font-normal text-gray-500">Mbps</span>
                </div>
                <div className="text-4xl scale-y-115">9.45</div>
                <div className="flex gap-1">
                    <span className="flex items-center justify-center rounded-full mt-0.5 size-5 border-[1.5px] border-yellow-500 p-1">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="yellow" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                        </svg>
                    </span><h1>Ping 71 ms</h1>
                </div>

                <div className="flex w-full justify-between">
                    <h1>Z Com Networks</h1>
                    <button className="text-blue-500">Test Again</button>
                </div>
            </div>
            {/* pc version */}
            <div className="hidden md:flex md:flex-col gap-2">
                <div className="flex">
                    <div className='flex gap-2 mx-6 font-semibold items-center'><h1>Share</h1>
                        <a href=""><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5 border-[1.5px] rounded-full p-0.5 border-blue-500 stroke-blue-500 hover:border-blue-300 hover:stroke-blue-300">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
                        </svg>
                        </a>
                        <a className='flex items-center justify-center rounded-full size-5 border-[1.5px] border-blue-500 hover:border-blue-300 text-blue-500 hover:text-blue-300 transition-colors' href=""><h1 className=' font-semibold scale-75'>X</h1></a>
                        <a className='flex items-center justify-center rounded-full size-5 border-[1.5px] border-blue-500 hover:border-blue-300 text-blue-500 hover:text-blue-300 transition-colors' href=""><h1 className=' scale-75 font-bold'>f</h1></a>
                        <a href="">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-blue-500 hover:stroke-blue-300">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                        </a>
                    </div>
                    <div className='flex shrink-0 font-light text-sm text-gray-400 gap-2'> <h1>Result ID</h1> <span className='text-blue-600 font-normal'>{(Math.random() * 1234566).toFixed(0)}</span></div>
                    <div className='flex mx-6 font-semibold gap-6'>
                        <div className='flex gap-1'>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-gray-400">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                            <a href="">RESULTS</a>
                        </div>
                        <div className='flex gap-1'>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 stroke-gray-400">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                            </svg>
                            <a href="">SETTINGS</a>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col p-4 bg-[#26273b] text-white rounded-2xl gap-6">
                    <div className="flex justify-center gap-10">
                        <div>
                            <div className="flex font-bold gap-2">
                                <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="teal" className="size-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m9 12.75 3 3m0 0 3-3m-3 3v-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                </svg>
                                </span>DOWNLOAD<span className="font-normal text-gray-500">Mbps</span>
                            </div>
                            <h1 className="text-6xl scale-y-125">9.45</h1>
                        </div>
                        <div>
                            <div className="flex font-bold gap-2">
                                <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="purple" className="size-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m15 11.25-3-3m0 0-3 3m3-3v7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                </svg>
                                </span>UPLOAD<span className="font-normal text-gray-500">Mbps</span>
                            </div>
                            <h1 className="text-6xl scale-y-125">5.82</h1>
                        </div>
                    </div>
                    <div className="flex justify-center gap-10">
                        <span>Ping <span className="text-gray-500">ms</span></span>
                        <div className="flex gap-2">
                            <span className="flex items-center justify-center rounded-full mt-0.5 size-5 border-[1.5px] border-yellow-500 p-1">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="yellow" className="size-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                                </svg>
                            </span>
                            <span>98</span></div>
                        <div className="flex gap-1"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="teal" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m9 12.75 3 3m0 0 3-3m-3 3v-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg> <span>181</span></div>
                        <div className="flex gap-1"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="purple" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m15 11.25-3-3m0 0-3 3m3-3v7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg> <span>389</span></div>

                    </div>
                    <div className="flex justify-between mx-6">
                        <div className="flex gap-4 items-center">
                            <div className="flex rounded-full size-20 bg-linear-to-t from-blue-500 to-blue-900  items-center justify-center">
                                <h1 className="flex bg-[#26273b] rounded-full size-19 items-center justify-center">GO</h1>
                            </div>
                            <div className="flex flex-col gap-2">
                                <div>
                                    <h1>Connections</h1>
                                    <h2 className="text-sm text-gray-500">Multi</h2>
                                </div>
                                <div>
                                    <h1>PTCL BROADBAND</h1>
                                    <h2 className="text-sm text-gray-500">Lahore</h2>
                                    <h2 className="text-blue-500">Change Server</h2>
                                </div>
                                <div>
                                    <h1>PTCL DSL</h1>
                                    <h2 className="text-sm text-gray-500">123.2312.123.12.1</h2>
                                </div>

                            </div>
                        </div>
                        <div className="flex flex-col gap-3">
                            <div>Rate your Provider</div>
                            <ul className="flex gap-1">{[1, 2, 3, 4, 5].map((n) => (

                                <li key={n}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 hover:fill-yellow-400 hover:stroke-yellow-400 cursor-pointer transition-colors"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                                </svg>
                                </li>
                            ))}</ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MainComponent

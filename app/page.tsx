export default function Home() {
        return (
            <div className="h-screen w-full flex items-center justify-center relative bg-[#0B0B0F]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-[60px] opacity-50 hidden md:block">
                    <div className="bg-gradient-to-r from-[#6c5ce7] via-[#3a86ff] to-[#6c5ce7] h-[600px] w-[600px] rounded-full" />
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-[60px] opacity-50 md:hidden">
                    <div className="bg-gradient-to-r from-[#6c5ce7] via-[#3a86ff] to-[#6c5ce7] h-[400px] w-[400px] rounded-full" />
                </div>
                <div className="flex flex-1 max-w-4xl w-full mx-6 flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-12 text-center">
                    <h1 className="text-5xl md:text-7xl leading-tight text-transparent bg-clip-text bg-gradient-to-r from-[#6c5ce7] via-[#3a86ff] to-[#6c5ce7]">Create Stunning AI Videos & Images</h1>
                    <p className="text-lg text-zinc-400">Generate AI videos, AI images, Talking Avatars and Social Media Shorts in seconds.</p>
                    <div className="flex flex-wrap gap-4 justify-center mt-12">
                        <button className="px-8 py-4 md:px-12 rounded-full bg-[#6f49e8] text-white transition-colors duration-500 hover:bg-[#4e29a6]">Get Started</button>
                        <button className="px-8 py-4 md:px-12 rounded-full border border-white transition-colors duration-500 hover:border-transparent hover:bg-[#353535]">Sign In</button>
                    </div>
                </div>
            </div>
        );
    }
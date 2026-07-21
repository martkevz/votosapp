const particles = Array.from({ length: 50 });

const BackgroundGlow = () => {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden bg-[var(--background)]">
            {/* Glow morado */}
            <div className="absolute left-[-250px] top-[-150px] h-[500px] w-[500px] animate-float rounded-full bg-[var(--purple)] opacity-20 blur-[150px]"/>
            {/* Glow teal */}
            <div className="absolute right-[-250px] top-[20%] h-[450px] w-[450px] animate-float-delay rounded-full bg-[var(--teal)] opacity-15 blur-[150px]" />

            {/* Glow inferior */}
            <div className="absolute bottom-[-250px] left-1/2 h-[550px] w-[550px] -translate-x-1/2 animate-float-slow rounded-full bg-[var(--purple)] opacity-10 blur-[100px]" />

            {/* Partículas */}
            {particles.map((_, index) => {

                const size = Math.random() * 6 + 2;

                return (
                <span
                    key={index}
                    className="particle"
                    style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 20}s`,
                    animationDuration: `${18 + Math.random() * 12}s`
                    }}
                />
                );
            })}
        </div>
    );
};

export default BackgroundGlow;
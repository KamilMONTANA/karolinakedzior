export default function Footer() {
    return (
        <footer className="bg-foreground text-white py-16 border-t border-white/10">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-16">
                    <div className="max-w-xs">
                        <h3 className="text-2xl font-bold text-primary mb-4">Fundacja Przygoda i Rozwój</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Łączymy psychologię, terapię i aktywność na łonie natury, by wspierać rozwój i budować wewnętrzną siłę młodych ludzi.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-12 text-sm">
                        <div className="space-y-4">
                            <h4 className="font-bold text-white uppercase tracking-wider text-xs">Fundacja</h4>
                            <nav className="flex flex-col gap-2 text-gray-400">
                                <a href="#about" className="hover:text-primary transition-colors">O nas</a>
                                <a href="#news" className="hover:text-primary transition-colors">Aktualności</a>
                                <a href="#safety" className="hover:text-primary transition-colors">Bezpieczeństwo</a>
                                <a href="#partners" className="hover:text-primary transition-colors">Partnerzy</a>
                            </nav>
                        </div>
                        <div className="space-y-4">
                            <h4 className="font-bold text-white uppercase tracking-wider text-xs">Oferta</h4>
                            <nav className="flex flex-col gap-2 text-gray-400">
                                <a href="#programs" className="hover:text-primary transition-colors">Akademia Mocy</a>
                                <a href="#workshops" className="hover:text-primary transition-colors">Ścieżki Mocy</a>
                                <a href="#programs" className="hover:text-primary transition-colors">Profilaktyka w Kajaku</a>
                            </nav>
                        </div>
                        <div className="space-y-4">
                            <h4 className="font-bold text-white uppercase tracking-wider text-xs">Kontakt</h4>
                            <nav className="flex flex-col gap-2 text-gray-400">
                                <a href="tel:+48500600700" className="hover:text-primary transition-colors">+48 500 600 700</a>
                                <a href="mailto:kontakt@karolinakedzior.pl" className="hover:text-primary transition-colors">kontakt@karolinakedzior.pl</a>
                            </nav>
                        </div>
                    </div>
                </div>

                {/* EU Funding Logos Section */}
                <div className="pt-12 border-t border-white/10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-8 opacity-70 hover:opacity-100 transition-opacity">
                            {/* Placeholder for EU Logos */}
                            <div className="flex items-center gap-4 bg-white/5 px-6 py-4 rounded-xl border border-white/10">
                                <div className="w-12 h-12 bg-white/10 rounded-md flex items-center justify-center text-xs text-center p-1">Logo UE</div>
                                <div className="text-left">
                                    <p className="text-[10px] font-bold text-white uppercase">Fundusze Europejskie</p>
                                    <p className="text-[10px] text-gray-400">dla Świętokrzyskiego</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 bg-white/5 px-6 py-4 rounded-xl border border-white/10">
                                <div className="w-12 h-12 bg-white/10 rounded-md flex items-center justify-center text-xs text-center p-1">Logo RP</div>
                                <div className="text-left">
                                    <p className="text-[10px] font-bold text-white uppercase">Rzeczpospolita Polska</p>
                                </div>
                            </div>
                        </div>

                        <div className="text-center md:text-right flex flex-col items-center md:items-end gap-3">
                            <p className="text-xs text-gray-500 font-medium italic">Projekt wspierany przez Fundusze Europejskie</p>
                            <div className="space-y-1">
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-medium opacity-60">
                                    &copy; {new Date().getFullYear()} Fundacja Przygoda i Rozwój
                                </p>
                                <p className="text-xs text-gray-400 font-semibold tracking-wide flex items-center gap-2">
                                    Design & Development:
                                    <span className="text-primary hover:text-white transition-all duration-300 border-b border-primary/20 hover:border-white">
                                        Kamil Pitner
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default function Footer() {
    return (
        <footer className="bg-foreground text-white py-12 border-t border-white/10">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-center md:text-left">
                        <h3 className="text-2xl font-bold text-primary mb-2">Karolina Kędzior</h3>
                        <p className="text-gray-400 text-sm max-w-xs">
                            Profesjonalne wsparcie rozwoju dziecka. Terapia, warsztaty, edukacja.
                        </p>
                    </div>

                    <div className="flex gap-8 text-sm text-gray-400">
                        <a href="#about" className="hover:text-primary transition-colors">O mnie</a>
                        <a href="#workshops" className="hover:text-primary transition-colors">Warsztaty</a>
                        <a href="#methodology" className="hover:text-primary transition-colors">Metodyka</a>
                        <a href="#contact" className="hover:text-primary transition-colors">Kontakt</a>
                    </div>

                    <div className="text-center md:text-right text-xs text-gray-500">
                        <p>&copy; {new Date().getFullYear()} Kamil Pitner. Wszelkie prawa zastrzeżone.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

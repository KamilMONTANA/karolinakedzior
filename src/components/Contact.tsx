"use client";

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-background relative overflow-hidden">
            {/* Animated Background Blobs */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 animate-pulse duration-[7000ms]" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-5xl mx-auto bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row">

                    {/* Contact Info */}
                    <div className="w-full md:w-2/5 bg-foreground p-12 text-white flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                        <div className="relative z-10">
                            <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight">
                                Porozmawiajmy o potrzebach <br /> Twojego dziecka
                            </h2>
                            <p className="text-gray-300 mb-8 text-lg">
                                Masz pytania? Chcesz umówić się na konsultację? <br />
                                Jestem tu, aby pomóc i doradzić najlepszą ścieżkę rozwoju.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">📞</div>
                                    <p>+48 123 456 789</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">✉️</div>
                                    <p>kontakt@karolinakedzior.pl</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">📍</div>
                                    <p>ul. Przykładowa 12/3<br />00-000 Warszawa</p>
                                </div>
                            </div>
                        </div>

                        <div className="relative z-10 mt-12">
                            <div className="flex gap-4">
                                {/* Social Icons */}
                                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary transition-colors flex items-center justify-center">FB</a>
                                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary transition-colors flex items-center justify-center">IG</a>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="w-full md:w-3/5 p-12 bg-white flex flex-col justify-center">
                        <form className="space-y-8">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Imię i nazwisko</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="Jan Kowalski" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Telefon</label>
                                    <input type="tel" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="123 456 789" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Email</label>
                                <input type="email" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="jan@example.com" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Wiadomość</label>
                                <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none" placeholder="W czym mogę pomóc?" />
                            </div>

                            <button type="submit" className="btn-shine w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                                Wyślij wiadomość
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

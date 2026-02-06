import Link from "next/link";
import { ArrowLeft, MapPinOff } from "lucide-react";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background p-6 text-center">
            <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-xl border border-gray-100 max-w-lg w-full relative overflow-hidden">
                {/* Decorative background blob */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

                <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-gray-400 relative z-10 rotate-3">
                    <MapPinOff className="w-10 h-10" />
                </div>

                <h2 className="text-3xl font-black text-foreground mb-3 relative z-10">
                    Strona nie znaleziona
                </h2>

                <p className="text-gray-500 mb-10 text-lg leading-relaxed relative z-10">
                    Wygląda na to, że zabłądziliśmy. Strona, której szukasz, nie istnieje lub została przeniesiona.
                </p>

                <Link
                    href="/"
                    className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-1 relative z-10"
                >
                    <ArrowLeft className="w-5 h-5" />
                    Wróć na stronę główną
                </Link>
            </div>
        </div>
    );
}

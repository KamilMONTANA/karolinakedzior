"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCcw } from "lucide-react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background p-6 text-center">
            <div className="bg-red-50 p-6 rounded-3xl border border-red-100 max-w-md w-full">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 text-red-600">
                    <AlertCircle className="w-8 h-8" />
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Coś poszło nie tak
                </h2>

                <p className="text-gray-600 mb-8 leading-relaxed">
                    Wystąpił nieoczekiwany błąd podczas ładowania tej strony.
                    Przepraszamy za niedogodności.
                </p>

                <button
                    onClick={reset}
                    className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-red-600/20 active:scale-95"
                >
                    <RefreshCcw className="w-4 h-4" />
                    Spróbuj ponownie
                </button>
            </div>
        </div>
    );
}

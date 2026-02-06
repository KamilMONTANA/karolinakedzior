"use client";

import dynamic from "next/dynamic";

const AccessibilityPanel = dynamic(() => import("./AccessibilityPanel"), {
    ssr: false,
});

export default function AccessibilityWrapper() {
    return <AccessibilityPanel />;
}

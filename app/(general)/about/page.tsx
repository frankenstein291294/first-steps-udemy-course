import { Metadata } from "next";

export const metadata:Metadata = {
    title: 'About page title',
    description: 'About page description',
    keywords: 'About page keywords'
};


export default function AboutPage() {
    return (
        <main className="flex flex-col items-center c-24">
            <span className="text-7xl">About Page</span>
        </main>
    )
}

import { Navbar } from "@/components";

export default function GeneralLayout({children}:{children: React.ReactNode}) {
    return (
        <>
            <Navbar/>
            <main className="flex flex-col items-center c-24">
                <span className="text-lg">Hola mundo layout</span>
                {children}
            </main>
        </>
    )
}

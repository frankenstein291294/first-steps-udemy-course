import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contact page title',
    description: 'Contact page description',
    keywords: 'Contact page keywords'
};

export default function ContactPage() {
    return (
        <>
            <span className="">Contact Page</span>
        </>
    )
}

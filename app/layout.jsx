import '../styles/globals.css';

export const metadata = {
    title: {
        template: '%s | Serabutan Online',
        default: 'Serabutan Online'
    }
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body className="antialiased">
                {children}
            </body>
        </html>
    );
}

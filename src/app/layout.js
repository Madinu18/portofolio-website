import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Portofolio - Muhammad Adi Nurhidayat',
  description:
    'Portfolio of Muhammad Adi Nurhidayat, an Electrical Engineering graduate focused on embedded software, firmware, and IoT systems.',
}

const themeScript = `
try {
  var stored = localStorage.getItem('theme');
  if (stored === 'light') {
    document.documentElement.classList.remove('dark');
  } else {
    document.documentElement.classList.add('dark');
  }
} catch (error) {
  document.documentElement.classList.add('dark');
}
`

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}

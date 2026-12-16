import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

// Self-hosted (latin, variable) so the build never depends on fetching Google Fonts.
const inter = localFont({
  src: './fonts/Inter-Variable.woff2',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap',
})

const plusJakartaSans = localFont({
  src: './fonts/PlusJakartaSans-Variable.woff2',
  variable: '--font-display',
  weight: '200 800',
  display: 'swap',
})

const jetbrainsMono = localFont({
  src: './fonts/JetBrainsMono-Variable.woff2',
  variable: '--font-jetbrains-mono',
  weight: '100 800',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Mayank Thakur — DevOps & Cloud Engineer',
  description:
    'Portfolio of Mayank Thakur, a DevOps & AWS Cloud Engineer specializing in AWS, Kubernetes, CI/CD automation, Terraform IaC, and DevSecOps. AWS Certified Solutions Architect.',
  keywords: [
    'Mayank Thakur',
    'DevOps Engineer',
    'Cloud Engineer',
    'AWS',
    'Kubernetes',
    'Terraform',
    'CI/CD',
    'DevSecOps',
  ],
  openGraph: {
    title: 'Mayank Thakur — DevOps & Cloud Engineer',
    description:
      'DevOps & Cloud Engineer specializing in AWS, Kubernetes, CI/CD automation and DevSecOps.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf8f2' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1917' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

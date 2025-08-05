export const metadata = {
  title: 'StudyGPT',
  description: 'Dein smarter Lernassistent',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  )
}
import '../styles/globals.css';

export const metadata = {
  title: 'Messy Dashboard App',
  description: 'A dashboard with many code quality issues',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{margin: 0, padding: 0, fontFamily: 'Arial, sans-serif'}}>
        <div style={{backgroundColor: '#333', color: 'white', padding: '15px 20px', marginBottom: '0px'}}>
          <h1 style={{margin: 0, fontSize: '24px'}}>Dashboard App</h1>
          <nav style={{marginTop: '10px'}}>
            <a href="/" style={{color: 'white', marginRight: '20px', textDecoration: 'none'}}>Home</a>
            <a href="/users" style={{color: 'white', marginRight: '20px', textDecoration: 'none'}}>Users</a>
            <a href="/characters" style={{color: 'white', marginRight: '20px', textDecoration: 'none'}}>Characters</a>
            <a href="/settings" style={{color: 'white', textDecoration: 'none'}}>Settings</a>
          </nav>
        </div>
        {children}
      </body>
    </html>
  )
}

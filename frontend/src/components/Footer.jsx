import React from 'react'

const Footer = () => {
  return (
    <footer style={{
      background: '#222',
      color: '#fff',
      padding: '24px 0',
      textAlign: 'center',
      marginTop: '40px'
    }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 16px' }}>
        <div style={{ marginBottom: 8 }}>
          <strong>Job Board</strong> &copy; {new Date().getFullYear()}
        </div>
        <div style={{ fontSize: 14, opacity: 0.8 }}>
          <a href="/about" style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}>About</a>
          <a href="/contact" style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}>Contact</a>
          <a href="/privacy" style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}>Privacy Policy</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar(){
  const loc = useLocation();
  return (
    <nav className="nav">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <strong>Shipping Box</strong>
        <div className="links" style={{marginLeft:8}}>
          <Link className={'small ' + (loc.pathname === '/' ? 'active' : '')} to="/" >Add Box</Link>
          <Link className={'small ' + (loc.pathname === '/list' ? 'active' : '')} to="/list">List Boxes</Link>
        </div>
      </div>
      <div>
        <a className="btn" href="/">Demo</a>
      </div>
    </nav>
  )
}

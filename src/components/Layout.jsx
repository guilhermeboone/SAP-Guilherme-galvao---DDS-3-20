
import React from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function Layout({children}){
  return (
    <div className="layout">
      <Sidebar />
      <div className="content-area">
        <Topbar />
        <div className="page">{children}</div>
      </div>
    </div>
  )
}

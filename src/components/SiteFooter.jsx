function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>Library Desk</span>
        <span>Library Management System · {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}

export default SiteFooter

import { footerInfo } from '../data/portfolioData'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>{footerInfo.copyright}</p>
        <span>{footerInfo.text}</span>
      </div>
    </footer>
  )
}

export default Footer
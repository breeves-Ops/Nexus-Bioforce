import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './AtlasPage.css'

// Houston Circular City 3D Atlas (/houston-atlas).
// The atlas itself is a self-contained page in public/atlas/ (index.html + atlas-data.json,
// with its 3D library in public/atlas/vendor/). Edit site facts in atlas-data.json.
export default function AtlasPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
    const previous = document.title
    document.title = 'Houston Circular City Atlas — Nexus Bioforce'
    return () => {
      document.title = previous
    }
  }, [])

  return (
    <div className="atlas-page">
      <div className="atlas-bar">
        <Link to="/houston-programs" className="atlas-back">
          ← Houston Programs
        </Link>
      </div>
      <iframe
        className="atlas-frame"
        src="/atlas/index.html"
        title="Houston Circular City 3D Atlas"
        allow="fullscreen"
      />
    </div>
  )
}

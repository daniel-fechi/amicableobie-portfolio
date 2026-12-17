import { Link } from 'react-router-dom'
export default function NotFound() {
  return <section className="not-found page-pad"><p className="eyebrow">404 / NOT FOUND</p><h1>This frame<br /><em>is missing.</em></h1><Link to="/" className="text-link">RETURN HOME →</Link></section>
}

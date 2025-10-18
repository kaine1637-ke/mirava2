"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/generate-video', label: 'Generate Video' },
  { href: '/generate-image', label: 'Generate Image', coming: true },
  { href: '/upscale', label: 'Upscale Video/Image', coming: true }
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="navbar navbar-expand-lg border-bottom" style={{background:'#0d131b'}}> 
      <div className="container-xxl">
        <Link className="navbar-brand" href="/dashboard">WorkerPanel</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {links.map(({ href, label, coming }) => (
              <li className="nav-item" key={href}>
                <Link className={`nav-link ${pathname?.startsWith(href) ? 'active' : ''}`} href={href}>
                  {label}
                  {coming ? <span className="ms-2 badge rounded-pill badge-coming">Coming Soon</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

const COL_DATA = [
  { heading: 'NEW LAUNCH',  links: ['CRED UPI','CRED Flash','CRED Mint','CRED Travel'] },
  { heading: 'SPONSORED',   links: ['Payments','Rewards','Design','INSIDER','PASS'] },
  { heading: 'COMPANY',     links: ['About Us','Careers','Press','Blog'] },
  { heading: 'RESOURCES',   links: ['Help Center','Contact','Security','Sitemap'] },
];

export default function Footer() {
  return (
    <footer style={{ padding: '80px', borderTop: '1px solid rgba(255,255,255,0.07)', background: '#080808' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr 1fr', gap: 60, paddingBottom: 60, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        {/* Brand */}
        <div>
          <svg width="34" height="39" viewBox="0 0 40 48" fill="none">
            <path d="M20 0L0 8V24C0 35.05 8.7 45.35 20 48C31.3 45.35 40 35.05 40 24V8L20 0Z" fill="white"/>
            <path d="M20 6L6 12V24C6 31.85 12.35 39.15 20 41.4C27.65 39.15 34 31.85 34 24V12L20 6Z" fill="#080808"/>
            <path d="M15 21L19 25L26 18" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <p style={{ fontSize: 13, color: '#808080', lineHeight: 1.7, marginTop: 18, maxWidth: 240 }}>
            India's most rewarding platform for the creditworthy. Built for those who've proven their trustworthiness.
          </p>
        </div>
        {/* Columns */}
        {COL_DATA.map(col => (
          <div key={col.heading}>
            <h5 style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#808080', marginBottom: 20 }}>{col.heading}</h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, padding: 0, margin: 0 }}>
              {col.links.map(l => (
                <li key={l}><a href="#" style={{ fontSize: 13, color: '#d8d8d8', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#fff'}
                  onMouseLeave={e => e.target.style.color = '#d8d8d8'}
                >{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 28, flexWrap: 'wrap', gap: 16 }}>
        <ul style={{ listStyle: 'none', display: 'flex', gap: 22, padding: 0, margin: 0, flexWrap: 'wrap' }}>
          {['Privacy Policy','Terms of Use','Cookie Policy','Grievance Policy'].map(l => (
            <li key={l}><a href="#" style={{ fontSize: 11, color: '#808080', textDecoration: 'none' }}>{l}</a></li>
          ))}
        </ul>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10 }}>
          <p style={{ fontSize: 11, color: '#808080' }}>© 2024 Dreamplug Technologies Pvt. Ltd.</p>
          <a
            href="https://www.linkedin.com/in/rudra-prasad-barada/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '7px 18px 7px 14px', borderRadius: 999,
              background: '#f8fbff', border: '1px solid #d9e2ec',
              color: '#334155', textDecoration: 'none',
              boxShadow: '0 2px 10px rgba(0,0,0,0.25)',
              transition: 'transform 0.2s, border-color 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#0a66c2'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#d9e2ec'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a66c2" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2, textAlign: 'left' }}>
              <span style={{ fontSize: 10, fontWeight: 500, color: '#64748b' }}>Designed by</span>
              <span style={{ fontSize: 11.5, fontWeight: 600, color: '#334155' }}>Rudra Prasad Barada</span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

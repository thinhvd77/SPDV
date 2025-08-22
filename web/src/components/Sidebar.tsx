import Link from 'next/link';
import { listChildrenAt } from '@/lib/content';

type Props = {
  slug?: string[];
};

export default function Sidebar({ slug }: Props) {
  const rootLinks = listChildrenAt();
  return (
    <aside className="sidebar" style={{ 
      minWidth: 280, 
      maxWidth: 320,
      padding: '2rem 1.5rem', 
      borderRight: '1px solid var(--border)',
      background: 'var(--sidebar)',
      height: 'fit-content',
      position: 'sticky',
      top: '80px'
    }}>
      <div className="mobile-sidebar-header">
        <h3 style={{ 
          marginTop: 0, 
          marginBottom: '1.5rem',
          fontSize: '1.125rem',
          fontWeight: 600,
          color: 'var(--text-primary)'
        }}>
          Danh mục chính
        </h3>
      </div>
      <nav>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="space-y-2">
          {rootLinks.map((l) => (
            <li key={l.href}>
              <Link 
                href={l.href}
                className="sidebar-link"
              >
                {l.isDirectory ? (
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" style={{ opacity: 0.7 }}>
                    <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" style={{ opacity: 0.7 }}>
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                )}
                {l.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

    </aside>
  );
}



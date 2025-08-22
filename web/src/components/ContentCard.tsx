import Link from 'next/link';
import { ContentLink } from '@/lib/content';

type Props = {
  link: ContentLink;
  showIcon?: boolean;
};

function FolderIcon() {
  return (
    <svg className="card-icon" viewBox="0 0 20 20" fill="currentColor" style={{ color: '#6366f1' }}>
      <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg className="card-icon" viewBox="0 0 20 20" fill="currentColor" style={{ color: '#ec4899' }}>
      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
    </svg>
  );
}

export default function ContentCard({ link, showIcon = true }: Props) {
  return (
    <Link href={link.href} className="card">
      <div className="card-title">{link.title}</div>
      <div className="card-subtitle">
        {showIcon && (link.isDirectory ? <FolderIcon /> : <DocumentIcon />)}
        <span style={{ 
          color: link.isDirectory ? '#6366f1' : '#ec4899',
          fontWeight: 500 
        }}>
          {link.isDirectory ? 'Thư mục' : 'Tài liệu'}
        </span>
      </div>
    </Link>
  );
}

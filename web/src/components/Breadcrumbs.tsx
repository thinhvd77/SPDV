import Link from 'next/link';

// Special cases that need custom mapping (same as in content.ts)
const SPECIAL_TITLE_MAP: Record<string, string> = {
  'huydongvon': 'Huy động vốn',
  'the': 'Thẻ',
  'tin_dung': 'Tín dụng',
  'ngan_hang_dien_tu': 'Ngân hàng điện tử',
  'kinh_doanh_ngoai_hoi': 'Kinh doanh ngoại hối',
  'thanh_toan_trong_nuoc': 'Thanh toán trong nước',
  'dich_vu_kieu_hoi': 'Dịch vụ kiều hối',
  'dich_vu_ngan_quy_va_quan_ly_tien_te': 'Dịch vụ ngân quỹ và quản lý tiền tệ',
  'dich_vu_dai_ly_bao_hiem_voi_abic_va_dich_vu_khac': 'Dịch vụ đại lý bảo hiểm với ABIC và dịch vụ khác'
};

function getDisplayTitle(folderName: string): string {
  // Check special cases first
  if (SPECIAL_TITLE_MAP[folderName]) {
    return SPECIAL_TITLE_MAP[folderName];
  }
  
  // Convert underscore format to proper Vietnamese title
  // Example: nhóm_bảo_hiểm_cháy_nổ -> Nhóm bảo hiểm cháy nổ
  return folderName
    .split('_')
    .map(word => {
      // Capitalize first letter of each word
      if (word.length === 0) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

type Props = {
  slug?: string[];
};

export default function Breadcrumbs({ slug }: Props) {
  const segments = slug ?? [];
  const crumbs = [{ label: 'Trang chủ', href: '/' }];
  let acc: string[] = [];
  
  for (const seg of segments) {
    acc = [...acc, seg];
    // Decode the segment to get the display title
    const decodedSeg = decodeURIComponent(seg);
    // Build the href by joining the accumulated segments without re-encoding
    const href = '/' + acc.join('/');
    crumbs.push({ 
      label: getDisplayTitle(decodedSeg), 
      href: href
    });
  }

  return (
    <nav 
      aria-label="Breadcrumb" 
      style={{ 
        fontSize: '0.875rem', 
        marginBottom: '2rem',
        padding: '1rem 0',
        borderBottom: '1px solid var(--border)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
        {crumbs.map((c, i) => (
          <span key={c.href} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {i > 0 && (
              <svg width="12" height="12" viewBox="0 0 20 20" fill="currentColor" style={{ opacity: 0.5 }}>
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            )}
            <Link 
              href={c.href}
              className={`breadcrumb-link ${i === crumbs.length - 1 ? 'breadcrumb-current' : ''}`}
            >
              {c.label}
            </Link>
          </span>
        ))}
      </div>
    </nav>
  );
}



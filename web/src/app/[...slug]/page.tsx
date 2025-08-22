import { Metadata } from 'next';
import Link from 'next/link';
import { allParams, getPageAt } from '@/lib/content';
// import Sidebar from '@/components/Sidebar';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContentCard from '@/components/ContentCard';

type PageProps = {
  params: Promise<{ slug?: string[] }>;
};

export async function generateStaticParams() {
  return allParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPageAt(slug);
  return {
    title: page?.title ?? 'Nội dung',
  };
}

export default async function ContentPage({ params }: PageProps) {
  const { slug } = await params;
  const page = await getPageAt(slug);
  if (!page) {
    return (
      <>
        {/* <Sidebar slug={slug} /> */}
        <main className="main-content" style={{ 
          flex: 1, 
          padding: '2rem 3rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <Breadcrumbs slug={slug} />
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <h1 style={{ 
              fontSize: '2rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              marginBottom: '1rem'
            }}>
              Không tìm thấy nội dung
            </h1>
            <p style={{ 
              color: 'var(--text-secondary)',
              marginBottom: '2rem',
              fontSize: '1.125rem'
            }}>
              Trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển.
            </p>
            <Link href="/" className="btn btn-primary">
              Quay về trang chủ
            </Link>
          </div>
        </main>
      </>
    );
  }

  if (page.links) {
    return (
      <>
        {/* <Sidebar slug={slug} /> */}
        <main className="main-content" style={{ 
          flex: 1, 
          padding: '2rem 3rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <Breadcrumbs slug={slug} />
          <section style={{ marginBottom: '2rem' }}>
            <h1 style={{ 
              margin: 0,
              fontSize: '2rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '0.5rem'
            }}>
              {page.title}
            </h1>
            <p style={{ 
              color: 'var(--text-secondary)',
              fontSize: '1rem'
            }}>
              {page.links.length} mục con
            </p>
          </section>
          
          <div className="grid grid-cols-auto">
            {page.links.map((link) => (
              <ContentCard key={link.href} link={link} />
            ))}
          </div>
        </main>
      </>
    );
  }

  return (
    <>
              {/* <Sidebar slug={slug} /> */}
        <main className="main-content" style={{ 
          flex: 1, 
          padding: '2rem 3rem',
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          <Breadcrumbs slug={slug} />
          <article style={{ 
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '2.5rem',
          boxShadow: 'var(--shadow)'
        }}>
          <header style={{ marginBottom: '2rem' }}>
            <h1 style={{ 
              margin: 0,
              fontSize: '2rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              lineHeight: 1.3
            }}>
              {page.title}
            </h1>
          </header>
          <div className="markdown" dangerouslySetInnerHTML={{ __html: page.html || '' }} />
        </article>
      </main>
    </>
  );
}



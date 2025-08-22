import { listChildrenAt } from "@/lib/content";
// import Sidebar from "@/components/Sidebar";
import ContentCard from "@/components/ContentCard";

export default function Home() {
  const roots = listChildrenAt();
  return (
    <>
      {/* <Sidebar /> */}
      <main className="main-content" style={{ 
        flex: 1, 
        padding: '2rem 3rem',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1
      }}>
        <section style={{ marginBottom: '3rem' }}>
          <h1 style={{ 
            margin: 0, 
            fontSize: '2.5rem',
            fontWeight: 700,
            color: 'transparent',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%,rgb(235, 106, 55) 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '0.75rem',
            textAlign: 'center',
            textShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            Danh mục sản phẩm dịch vụ khách hàng cá nhân 2024
          </h1>
          <p style={{ 
            color: 'var(--text-secondary)', 
            fontSize: '1.25rem',
            fontFamily: 'Times New Roman',
            fontWeight: 600,
            lineHeight: 1.6,
            maxWidth: '600px',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            Khám phá và truy cập các tài liệu, hướng dẫn và thông tin chi tiết về các sản phẩm dịch vụ khách hàng cá nhân 2024.
          </p>
        </section>
        
        <section>
          <h2 style={{
            fontSize: '2rem',
            fontFamily: 'Times New Roman',
            fontWeight: 600,
            color: 'transparent',
            background: 'linear-gradient(135deg, #ec4899 0%, #f97316 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '1.5rem',
            textAlign: 'center'
          }}>
            Danh mục chính
          </h2>
          <div className="grid grid-cols-auto">
            {roots.map((link) => (
              <ContentCard key={link.href} link={link} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

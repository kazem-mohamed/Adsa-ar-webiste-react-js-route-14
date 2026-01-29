import { useParams, Link } from 'react-router';
import { useState } from 'react';
import blogData from './blogData.json';

export default function Article() {
  const { slug } = useParams();
  const [activeSection, setActiveSection] = useState('');

  // البحث عن المقال
  const post = blogData.posts.find(p => p.slug === slug);

  // لو المقال مش موجود
  if (!post) {
    return null;
  }

  // مقالات مشابهة من نفس التصنيف
  const relatedPosts = blogData.posts
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  // تقسيم المحتوى إلى أقسام
  const contentSections = post.content.split('##').filter(section => section.trim());
  
  // استخراج العناوين للـ Table of Contents
  const tableOfContents = contentSections.map((section, index) => {
    const lines = section.trim().split('\n');
    const title = lines[0].trim();
    return {
      id: `section-${index}`,
      title: title,
      number: index + 1
    };
  });

  // Scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  // Share handlers
  const handleShare = (platform) => {
    const url = window.location.href;
    const title = post.title;
    
    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`,
      copy: url
    };

    if (platform === 'copy') {
      navigator.clipboard.writeText(url);
      alert('تم نسخ الرابط! 📋');
    } else {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
  };

  return (
    <div className="article-page">
      
      {/* Hero Section with Background Image */}
      <section className="article-hero" style={{backgroundImage: `url(${post.image})`}}>
        <div className="article-hero-overlay">
          <div className="container">
            
            {/* Breadcrumb */}
            <div className="article-breadcrumb">
              <Link to="/">
                <i className="fas fa-home"></i>
              </Link>
              <i className="fas fa-chevron-left mx-2"></i>
              <Link to="/blog">المدونة</Link>
              <i className="fas fa-chevron-left mx-2"></i>
              <span>{post.category}</span>
            </div>

            <div className="article-hero-content">
              
              {/* Category Badge + Meta */}
              <div className="article-hero-meta-row">
                <Link 
                  to={`/blog?category=${post.category}`}
                  className="article-category-badge"
                >
                  {post.category}
                </Link>
                <div className="article-hero-meta-items">
                  <div className="article-hero-meta">
                    <i className="far fa-calendar"></i>
                    <span>{post.date}</span>
                  </div>
                  <div className="article-hero-meta">
                    <i className="far fa-clock"></i>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>

              {/* Title */}
              <h1 className="article-hero-title">{post.title}</h1>

              {/* Author */}
              <div className="article-hero-author">
                <img src={post.author.avatar} alt={post.author.name} />
                <div className="author-info">
                  <div className="author-name">{post.author.name}</div>
                  <div className="author-role">{post.author.role}</div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="article-content-section">
        <div className="container">
          <div className="article-layout">
            
            {/* Sidebar */}
            <aside className="article-sidebar">
              
              {/* Table of Contents */}
              <div className="toc-card">
                <div className="toc-header">
                  <i className="fas fa-list"></i>
                  <span>محتويات المقال</span>
                </div>
                <div className="toc-list">
                  {tableOfContents.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`toc-item ${activeSection === item.id ? 'active' : ''}`}
                    >
                      <span className="toc-number">{item.number}</span>
                      <span className="toc-title">{item.title}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Reading Time & Date */}
              <div className="reading-info-card">
                <div className="reading-info-item">
                  <i className="far fa-calendar"></i>
                  <div className="info-content">
                    <div className="info-value">{post.date}</div>
                    <div className="info-label">تاريخ النشر</div>
                  </div>
                </div>
                <div className="reading-info-divider"></div>
                <div className="reading-info-item">
                  <i className="far fa-clock"></i>
                  <div className="info-content">
                    <div className="info-value">{post.readTime}</div>
                    <div className="info-label">وقت القراءة</div>
                  </div>
                </div>
              </div>

              {/* Newsletter Card */}
              <div className="sidebar-newsletter-card">
                <div className="newsletter-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <h3 className="newsletter-title">لا تفوت جديدنا</h3>
                <p className="newsletter-text">
                  اشترك للحصول على أحدث المقالات
                </p>
                <Link to="/blog" className="btn-newsletter-browse">
                  تصفح المزيد
                </Link>
              </div>

            </aside>

            {/* Main Content */}
            <main className="article-main-content">
              
              {/* Intro */}
              <div className="article-intro">
                <p>{post.excerpt}</p>
              </div>

              {/* Content Sections */}
              {contentSections.map((section, index) => {
                const lines = section.trim().split('\n');
                const title = lines[0].trim();
                const content = lines.slice(1).join('\n').trim();

                return (
                  <div key={index} id={`section-${index}`} className="content-section">
                    <h2 className="content-heading">
                      <i className="fas fa-camera"></i>
                      <span>{title}</span>
                    </h2>
                    <div className="content-text">
                      {content.split('\n\n').map((paragraph, pIndex) => (
                        <p key={pIndex}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                );
              })}

              {/* Tags */}
              <div className="article-tags">
                <div className="tags-header">
                  <i className="fas fa-tags"></i>
                  <span>الوسوم</span>
                </div>
                <div className="tags-list">
                  {post.tags.map((tag, index) => (
                    <span key={index} className="tag-item">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Share */}
              <div className="article-share">
                <div className="share-header">
                  <i className="fas fa-share-alt"></i>
                  <span>شارك المقال</span>
                </div>
                <div className="share-buttons">
                  <button onClick={() => handleShare('copy')} className="share-btn" title="نسخ الرابط">
                    <i className="fas fa-link"></i>
                  </button>
                  <button onClick={() => handleShare('linkedin')} className="share-btn" title="LinkedIn">
                    <i className="fab fa-linkedin"></i>
                  </button>
                  <button onClick={() => handleShare('whatsapp')} className="share-btn" title="WhatsApp">
                    <i className="fab fa-whatsapp"></i>
                  </button>
                  <button onClick={() => handleShare('twitter')} className="share-btn" title="X (Twitter)">
                    <i className="fab fa-x-twitter"></i>
                  </button>
                </div>
              </div>

              {/* Author Card */}
              <div className="article-author-card">
              
                <div className="author-card-content">
                  <img src={post.author.avatar} alt={post.author.name} className="author-card-avatar" />
                  <div className="author-card-info">
                    <span className="author-card-label">كاتب المقال</span>
                    <div className="author-card-name">{post.author.name}</div>
                    <div className="author-card-role">{post.author.role}</div>
                    <p className="author-card-bio">
                      مصور محترف، شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.
                    </p>
                  </div>
                </div>
              </div>

            </main>

          </div>
        </div>
      </section>

      {/* Related Posts Section */}
      {relatedPosts.length > 0 && (
        <section className="related-posts-section">
          <div className="container">
            
            <div className="related-posts-header">
              <div className="related-header-content">
                <div className="related-badge">
                  <i class="fa-solid fa-images"></i>
                  <span>مقالات قد تعجبك</span>
                </div>
                <h2 className="related-title">استكشف المزيد من المحتوى المميز</h2>
              </div>
              <Link to="/blog" className="btn-view-all-related">
                عرض الكل
                <i className="fas fa-arrow-left"></i>
              </Link>
            </div>

            <div className="related-posts-grid">
              {relatedPosts.map((relatedPost) => (
                <Link key={relatedPost.id} to={`/blog/${relatedPost.slug}`} className="related-post-card">
                  
                  <div className="related-post-image">
                    <img src={relatedPost.image} alt={relatedPost.title} />
                    <span className="related-post-badge">{relatedPost.category}</span>
                  </div>

                  <div className="related-post-content">
                    <h3 className="related-post-title">{relatedPost.title}</h3>

                    <div className="related-post-footer">
                      <div className="related-post-meta">
                        <span>{relatedPost.readTime}</span>
                        <span className="meta-dot">•</span>
                        <span>{relatedPost.date}</span>
                      </div>

                      <div className="related-post-author">
                        <span>{relatedPost.author.name}</span>
                        <img src={relatedPost.author.avatar} alt={relatedPost.author.name} />
                      </div>
                    </div>
                  </div>

                </Link>
              ))}
            </div>

          </div>
        </section>
      )}

    </div>
  );
}
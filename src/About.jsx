import { Link } from 'react-router';
import blogData from './blogData.json';

export default function About() {
  // استخراج كل المؤلفين الفريدين من المقالات
  const authors = [];
  const seenAuthors = new Set();
  
  blogData.posts.forEach(post => {
    if (!seenAuthors.has(post.author.name)) {
      seenAuthors.add(post.author.name);
      authors.push(post.author);
    }
  });

  return (
    <div className="about-page">
      
      {/* Hero Section */}
      <section className="about-hero-section">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-10">
              <div className="about-hero-badge mb-4">
                <i className="fas fa-circle"></i>
                <i className="fas fa-circle"></i>
                من نحن
              </div>
              <h1 className="about-hero-title mb-4">
                مهمتنا هي <span className="text-highlight">الإعلام والإلهام</span>
              </h1>
              <p className="about-hero-description">
                مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية<br />
                لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من<br />
                خلال محتوى عالي الجودة.
              </p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="row g-4 mt-5 justify-content-center">
            <div className="col-lg-3 col-md-6">
              <div className="about-stat-card">
                <div className="about-stat-icon">
                  <i className="fas fa-users"></i>
                </div>
                <div className="about-stat-number">+2مليون</div>
                <div className="about-stat-label">قارئ شهري</div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="about-stat-card">
                <div className="about-stat-icon">
                  <i className="far fa-newspaper"></i>
                </div>
                <div className="about-stat-number">+500</div>
                <div className="about-stat-label">مقالة منشورة</div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="about-stat-card">
                <div className="about-stat-icon">
                  <i className="fas fa-pen-nib"></i>
                </div>
                <div className="about-stat-number">+50</div>
                <div className="about-stat-label">كاتب خبير</div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="about-stat-card">
                <div className="about-stat-icon">
                  <i className="fas fa-book"></i>
                </div>
                <div className="about-stat-number">+15</div>
                <div className="about-stat-label">تصنيف</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="about-section-title">
              | <span className="text-highlight">قيمنا</span> |
            </h2>
            <p className="about-section-subtitle">
              المبادئ التي نؤمن بها ونقوم بإنشائها
            </p>
          </div>

          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="value-card">
                <div className="value-icon">
                  <i className="fas fa-bullseye"></i>
                </div>
                <h3 className="value-title">الجودة أولاً</h3>
                <p className="value-description">
                  محتوى مدروس ومكتوب بخبرة
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="value-card">
                <div className="value-icon">
                  <i className="fas fa-bolt"></i>
                </div>
                <h3 className="value-title">تركيز عملي</h3>
                <p className="value-description">
                  أمثلة واقعية يمكنك تطبيقها اليوم
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="value-card">
                <div className="value-icon">
                  <i className="fas fa-handshake"></i>
                </div>
                <h3 className="value-title">المجتمع</h3>
                <p className="value-description">
                  نتعلم مع إلى المصورين
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="value-card">
                <div className="value-icon">
                  <i className="fas fa-sync-alt"></i>
                </div>
                <h3 className="value-title">دائماً محدث</h3>
                <p className="value-description">
                  أحدث التوجهات وأفضل الممارسات
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <div className="about-team-badge mb-3">
            </div>
            <h2 className="about-section-title mb-3">تعرف على كتّابنا</h2>
            <p className="about-section-subtitle">
              فريقنا من المصورين والكتّاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.
            </p>
          </div>

          <div className="row g-4">
            {authors.map((author, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="team-member-card">
                  <div className="team-member-image-wrapper">
                    <img 
                      src={author.avatar} 
                      alt={author.name}
                      className="team-member-image"
                    />
                    <div className="team-member-badge">
                    </div>
                  </div>
                  <div className="team-member-info">
                    <h3 className="team-member-name">{author.name}</h3>
                    <p className="team-member-role">{author.role}</p>
                    <div className="team-member-socials">
                      <a href="#" className="team-social-link">
                        <i className="fab fa-linkedin"></i>
                      </a>
                      <a href="#" className="team-social-link">
                        <i className="fab fa-github"></i>
                      </a>
                      <a href="#" className="team-social-link">
                        <i className="fab fa-x-twitter"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="about-cta-box">
                <h2 className="about-cta-title">
                  لديك أسئلة؟ دعنا نتحدث!
                </h2>
                <p className="about-cta-description">
                  نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء<br />
                  التحية، لا تتردد في التواصل.
                </p>
                <div className="about-cta-buttons">
                  <Link to="/blog" className="btn-cta-outline">
                    <i className="fas fa-book-open ms-2"></i>
                    تصفح المقالات
                  </Link>
                  <a href="mailto:contact@example.com" className="btn-cta-primary">
                    <i className="fas fa-envelope ms-2"></i>
                    تواصل معنا
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
import { Link } from 'react-router';
import { useState } from 'react';
import blogData from './blogData.json';

export default function Home() {
  const [email, setEmail] = useState('');
  
  // أول 3 مقالات مميزة
  const featuredPosts = blogData.posts.filter(post => post.featured).slice(0, 3);
  
  // أحدث 3 مقالات
  const latestPosts = blogData.posts.slice(0, 3);
  
  // التصنيفات
  const categories = blogData.categories;

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('تم الاشتراك بنجاح! 🎉');
    setEmail('');
  };

  return (
    <div className="home-page">
      
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center">
              
              {/* Badge */}
              <div className="hero-badge">
                <i className="fas fa-circle"></i>
                <i className="fas fa-circle"></i>
                مرحباً بك في عدسة
              </div>
              
              {/* العنوان */}
              <h1 className="hero-title">
                اكتشف <span className="highlight">فن</span><br />
                التصوير الفوتوغرافي
              </h1>
              
              {/* الوصف */}
              <p className="hero-subtitle">
                انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير
              </p>
              
              {/* الأزرار */}
              <div className="hero-buttons">
                <Link to="/about" className="btn btn-hero-outline">
                  <i className="fas fa-info-circle ms-2"></i>
                  اعرف المزيد
                </Link>
                <Link to="/blog" className="btn btn-hero-primary">
                  <i className="fas fa-arrow-left ms-2"></i>
                  استكشف المقالات
                </Link>
              </div>

            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="container mt-5">
          <div className="row g-3 justify-content-center">
            <div className="col-6 col-md-3">
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="fas fa-pen-nib"></i>
                </div>
                <div className="stat-number">6</div>
                <div className="stat-label">كاتب</div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="fas fa-folder"></i>
                </div>
                <div className="stat-number">4</div>
                <div className="stat-label">تصنيفات</div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="fas fa-users"></i>
                </div>
                <div className="stat-number">10آلاف+</div>
                <div className="stat-label">قارئ</div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="far fa-newspaper"></i>
                </div>
                <div className="stat-number">50+</div>
                <div className="stat-label">مقالة</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. مقالات مختارة (Featured Posts) */}
      <section className="featured-posts-section py-5">
        <div className="container">
          
          {/* Header */}
          <div className="row align-items-center mb-5">
            <div className="col-md-8">
              <div className="section-badge mb-3 d-inline-flex align-items-center">
                <i className="fas fa-circle"></i>
                <i className="fas fa-circle"></i>
                مميز
              </div>
              <h2 className="section-title mb-2">مقالات مختارة</h2>
              <p className="section-subtitle">محتوى منتقى لبدء رحلة تعلمك</p>
            </div>
            <div className="col-md-4 text-md-end mt-3 mt-md-0">
              <Link to="/blog" className="btn btn-view-all">
                <i className="fas fa-arrow-left ms-2"></i>
                عرض الكل
              </Link>
            </div>
          </div>

          {/* Posts Grid */}
          <div className="row g-4">
            {featuredPosts.map((post) => (
              <div key={post.id} className="col-12">
                <div className="featured-post-card">
                  <div className="row g-0">
                    
                    {/* المحتوى */}
                    <div className="col-md-6">
                      <div className="post-content">
                        
                        {/* Meta Info */}
                        <div className="post-meta mb-3">
                          <span className="meta-item">{post.date}</span>
                          <span className="meta-dot">•</span>
                          <span className="meta-item">
                            <i className="far fa-clock ms-1"></i>
                            {post.readTime}
                          </span>
                        </div>

                        {/* العنوان */}
                        <h3 className="post-title mb-3">
                          {post.title}
                        </h3>

                        {/* الوصف */}
                        <p className="post-excerpt mb-4">
                          {post.excerpt}
                        </p>

                        {/* Author & CTA */}
                        <div className="post-footer">
                          <Link 
                            to={`/blog/${post.slug}`} 
                            className="btn btn-read-more"
                          >
                            <i className="fas fa-arrow-left ms-2"></i>
                            اقرأ المقال
                          </Link>
                          <div className="author-info">
                            <div className="text-end">
                              <div className="author-name">{post.author.name}</div>
                              <div className="author-role">{post.author.role}</div>
                            </div>
                            <img 
                              src={post.author.avatar} 
                              alt={post.author.name}
                              className="author-avatar"
                            />
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* الصورة */}
                    <div className="col-md-6">
                      <div className="post-image-wrapper">
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className="post-image"
                        />
                        <span className="post-badge">{post.category}</span>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Categories */}
      <section className="categories-section py-5">
        <div className="container">
          
          {/* Header */}
          <div className="text-center mb-5">
            <div className="section-badge mb-3 d-inline-flex align-items-center">
              <i className="fas fa-circle"></i>
              <i className="fas fa-circle"></i>
              التصنيفات
            </div>
            <h2 className="section-title mb-2">استكشف حسب الموضوع</h2>
            <p className="section-subtitle">اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>

          {/* Categories Grid */}
          <div className="row g-4">
            {categories.map((category, index) => {
              // تحديد الأيقونات حسب التصنيف
              const icons = {
                'معدات': 'fa-cog',
                'تقنيات': 'fa-layer-group',
                'مناظر طبيعية': 'fa-mountain',
                'بورتريه': 'fa-user',
                'إضاءة': 'fa-lightbulb'
              };

              return (
                <div key={index} className="col-lg-4 col-md-6">
                  <Link 
                    to={`/blog?category=${category.name}`}
                    className="category-card"
                  >
                    <div className="category-icon">
                      <i className={`fas ${icons[category.name] || 'fa-camera'}`}></i>
                    </div>
                    <h3 className="category-name">{category.name}</h3>
                    <p className="category-count">{category.count} مقالة</p>
                  </Link>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. أحدث المقالات (Latest Articles) */}
      <section className="latest-articles-section py-5">
        <div className="container">
          
          {/* Header */}
          <div className="row align-items-center mb-5">
            <div className="col-12 text-end">
              <div className="latest-badge mb-3 d-inline-flex align-items-center">
                <i className="fas fa-circle"></i>
                <i className="fas fa-circle"></i>
                الأحدث
              </div>
              <h2 className="latest-title mb-2">أحدث المقالات</h2>
              <p className="latest-subtitle">محتوى جديد طازج من المطبعة</p>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="row g-4 mb-4">
            {latestPosts.map((post) => (
              <div key={post.id} className="col-lg-4 col-md-6">
                <Link to={`/blog/${post.slug}`} className="latest-article-card">
                  
                  {/* الصورة */}
                  <div className="latest-article-image">
                    <img src={post.image} alt={post.title} />
                    <span className="article-category-badge">{post.category}</span>
                  </div>

                  {/* المحتوى */}
                  <div className="latest-article-content">
                    
                    {/* Meta */}
                    <div className="article-meta mb-3">
                      <span className="meta-item">
                        <i className="far fa-clock ms-1"></i>
                        {post.readTime}
                      </span>
                      <span className="meta-dot">•</span>
                      <span className="meta-item">{post.date}</span>
                    </div>

                    {/* العنوان */}
                    <h3 className="article-card-title">{post.title}</h3>

                    {/* الوصف */}
                    <p className="article-card-excerpt">{post.excerpt}</p>

                    {/* Author */}
                    <div className="article-author">
                      <img 
                        src={post.author.avatar} 
                        alt={post.author.name}
                        className="author-avatar-small"
                      />
                      <div>
                        <div className="author-name-small">{post.author.name}</div>
                        <div className="author-role-small">{post.author.role}</div>
                      </div>
                    </div>

                  </div>

                </Link>
              </div>
            ))}
          </div>

          {/* زر عرض جميع المقالات */}
          <div className="row">
            <div className="col-12 text-center">
              <Link to="/blog" className="btn btn-view-all-articles">
                <i className="fas fa-arrow-left ms-2"></i>
                عرض جميع المقالات
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 5. Newsletter */}
      <section className="newsletter-section py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              
              <div className="newsletter-box">
                
                {/* الأيقونة */}
                <div className="newsletter-icon mb-4">
                  <i className="fas fa-envelope"></i>
                </div>

                {/* العنوان */}
                <h2 className="newsletter-title mb-3">
                  اشترك في <span className="text-highlight">نشرتنا الإخبارية</span>
                </h2>

                {/* الوصف */}
                <p className="newsletter-description mb-4">
                  احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
                </p>

                {/* Form */}
                <form onSubmit={handleSubscribe} className="newsletter-form-home mb-4">
                  <input 
                    type="email"
                    placeholder="أدخل بريدك الإلكتروني"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="newsletter-input"
                  />
                  <button type="submit" className="btn-newsletter-submit">
                    اشترك الآن
                  </button>
                </form>

                {/* Footer Info */}
                <div className="newsletter-footer-info">
                  <div className="d-flex align-items-center justify-content-center gap-4 flex-wrap f-reverse">
                    <div className="newsletter-stat">
                      <div className="d-flex align-items-center gap-2 f-reverse">
                        <div className="subscribers-avatars">
                          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop" alt="" />
                          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop" alt="" />
                          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop" alt="" />
                        </div>
                        <span className="newsletter-info-text">انضم لـ <strong>10,000+</strong> مصور</span>
                      </div>
                    </div>
                    <span className="newsletter-info-text">بدون إزعاج</span>
                    <span className="newsletter-info-text">إلغاء الاشتراك في أي وقت</span>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
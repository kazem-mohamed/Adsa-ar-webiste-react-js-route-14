import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import blogData from './blogData.json';

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  // الحصول على التصنيف من الـ URL
  const selectedCategory = searchParams.get('category') || 'جميع المقالات';

  // فلترة المقالات حسب التصنيف
  let filteredPosts = selectedCategory === 'جميع المقالات' 
    ? blogData.posts 
    : blogData.posts.filter(post => post.category === selectedCategory);

  // فلترة المقالات حسب البحث
  if (searchQuery) {
    filteredPosts = filteredPosts.filter(post => 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Pagination
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  // تغيير التصنيف
  const handleCategoryChange = (category) => {
    if (category === 'جميع المقالات') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
    setCurrentPage(1);
  };

  // تغيير الصفحة
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // جميع التصنيفات + "جميع المقالات"
  const allCategories = ['جميع المقالات', ...blogData.categories.map(cat => cat.name)];

  return (
    <div className="blog-page">
      
      {/* Header Section */}
      <section className="blog-header-section">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <div className="blog-header-badge mb-3">
                <i className="fas fa-book-open ms-2"></i>
                <i className="fas fa-circle"></i>
                <i className="fas fa-circle"></i>
                مدونتنا
              </div>
              <h1 className="blog-header-title mb-3">
                استكشف <span className="text-highlight">مقالاتنا</span>
              </h1>
              <p className="blog-header-description">
                اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Search Section */}
      <section className="blog-filters-section py-5">
        <div className="container">
          
          {/* Search + Categories + View Mode */}
          <div className="row g-3 align-items-center mb-5">
            
            {/* Search + View Mode */}
            <div className="col-lg-4 order-lg-1 order-2">
              <div className="d-flex gap-2">
                {/* View Mode Buttons */}
                <div className="view-mode-buttons">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`view-mode-btn ${viewMode === 'grid' ? 'active' : ''}`}
                    title="عرض الشبكة"
                  >
                    <i className="fas fa-th"></i>
                  </button>
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`view-mode-btn ${viewMode === 'list' ? 'active' : ''}`}
                    title="عرض القائمة"
                  >
                    <i className="fas fa-bars"></i>
                  </button>
                </div>

                {/* Search */}
                <div className="search-box flex-grow-1">
                  <i className="fas fa-search search-icon"></i>
                  <input 
                    type="text"
                    placeholder="ابحث في المقالات..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="search-input"
                  />
                </div>
              </div>
            </div>

            {/* Categories */}
            <div className="col-lg-8 order-lg-2 order-1">
              <div className="categories-tabs">
                {allCategories.map((category, index) => (
                  <button
                    key={index}
                    onClick={() => handleCategoryChange(category)}
                    className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Posts Grid/List */}
          {currentPosts.length === 0 ? (
            <div className="no-results">
              <i className="fas fa-search mb-3"></i>
              <h3>لا توجد نتائج</h3>
              <p>لم نعثر على أي مقالات تطابق بحثك</p>
            </div>
          ) : (
            <>
              <div className={viewMode === 'grid' ? 'posts-grid' : 'posts-list'}>
                {currentPosts.map((post) => (
                  <Link 
                    key={post.id} 
                    to={`/blog/${post.slug}`}
                    className={viewMode === 'grid' ? 'blog-post-card' : 'blog-post-card-list'}
                  >
                    
                    {/* الصورة */}
                    <div className="blog-post-image">
                      <img src={post.image} alt={post.title} />
                      <span className="post-category-badge">{post.category}</span>
                    </div>

                    {/* المحتوى */}
                    <div className="blog-post-content">
                      
                      {/* Meta */}
                      <div className="blog-post-meta">
                        <span className="meta-item">
                          <i className="far fa-clock ms-1"></i>
                          {post.readTime}
                        </span>
                        <span className="meta-dot">•</span>
                        <span className="meta-item">{post.date}</span>
                      </div>

                      {/* العنوان */}
                      <h3 className="blog-post-title">{post.title}</h3>

                      {/* الوصف */}
                      <p className="blog-post-excerpt">{post.excerpt}</p>

                      {/* Author & Arrow */}
                      <div className="blog-post-footer">
                        <div className="blog-post-author">
                          <img 
                            src={post.author.avatar} 
                            alt={post.author.name}
                            className="author-avatar-blog"
                          />
                          <div>
                            <div className="author-name-blog">{post.author.name}</div>
                            <div className="author-role-blog">{post.author.role}</div>
                          </div>
                        </div>
                        <div className="read-more-arrow">
                          <i className="fas fa-arrow-left"></i>
                        </div>
                      </div>

                    </div>

                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination-container">
                  <p className="pagination-info">
                    صفحة {currentPage} من {totalPages}
                  </p>
                  <div className="pagination-buttons">
                    {/* Previous Button */}
                    <button 
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="pagination-btn pagination-arrow"
                    >
                      <i className="fas fa-chevron-right"></i>
                    </button>

                    {/* Page Numbers */}
                    {[...Array(totalPages)].map((_, index) => {
                      const pageNumber = index + 1;
                      return (
                        <button
                          key={pageNumber}
                          onClick={() => handlePageChange(pageNumber)}
                          className={`pagination-btn ${currentPage === pageNumber ? 'active' : ''}`}
                        >
                          {pageNumber}
                        </button>
                      );
                    })}

                    {/* Next Button */}
                    <button 
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="pagination-btn pagination-arrow"
                    >
                      <i className="fas fa-chevron-left"></i>
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

        </div>
      </section>

    </div>
  );
}
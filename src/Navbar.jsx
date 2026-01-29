import { useState } from 'react';
import { Link, NavLink } from 'react-router';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="custom-navbar">
      <div className="container">
        <div className="row align-items-center justify-content-between">
          
          {/* الشعار - يظهر دائماً */}
          <div className="col-6 col-lg-2 order-1 order-lg-3">
            <Link to="/" className="navbar-brand-custom">
              <div className="brand-content">
                <img 
                  src="/logo-GdqARQRt.png" 
                  alt="عدسة Logo" 
                  className="brand-logo-img"
                />
                <div className="brand-info d-none d-md-flex">
                  <span className="brand-name">عدسة</span>
                  <span className="brand-subtitle">عالم التصوير الفوتوغرافي</span>
                </div>
              </div>
            </Link>
          </div>

          {/* الروابط - تختفي في الموبايل */}
          <div className="col-lg-3 order-3 order-lg-2 d-none d-lg-block">
            <ul className="navbar-links">
              <li>
                <NavLink to="/about">من نحن</NavLink>
              </li>
              <li>
                <NavLink to="/blog">المدونة</NavLink>
              </li>
              <li>
                <NavLink to="/">الرئيسية</NavLink>
              </li>
            </ul>
          </div>

          {/* الأزرار والـ Toggle */}
          <div className="col-6 col-lg-3 order-2 order-lg-1">
            <div className="d-flex align-items-center justify-content-end justify-content-lg-start gap-2">
              {/* الأزرار - تختفي في الموبايل */}
              <div className="navbar-actions d-none d-lg-flex gap-lg-5 f-revers">
                <button className="btn-icon btn-search">
                  <i className="fas fa-search "></i>
                </button>
                <Link
                 to="/blog"
                     className="btn-primary-orange">
                     ابدأ القراءة
                          </Link>
              </div>

              {/* زر Toggle - يظهر فقط في الموبايل */}
              <button 
                className="navbar-toggle d-lg-none" 
                onClick={() => setIsOpen(!isOpen)}
              >
                <i className="fas fa-bars"></i>
              </button>
            </div>
          </div>

          {/* القائمة المنسدلة للموبايل */}
          {isOpen && (
            <div className="col-12 order-4 d-lg-none">
              <div className="mobile-menu">
                <NavLink to="/" onClick={() => setIsOpen(false)}>الرئيسية</NavLink>
                <NavLink to="/blog" onClick={() => setIsOpen(false)}>المدونة</NavLink>
                <NavLink to="/about" onClick={() => setIsOpen(false)}>من نحن</NavLink>
                <div className="mobile-actions">
                  <button className="btn-primary-orange w-100 mb-2">
                    ابدأ القراءة
                  </button>
                  <button className="btn-search-mobile w-100">
                    <i className="fas fa-search ms-2 "></i>
                    بحث
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </nav>
  );
}
import { useState } from 'react';
import { Link } from 'react-router';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('تم الاشتراك بنجاح!');
    setEmail('');
  };

  return (
    <footer className="custom-footer">
      <div className="container">
        {/* المحتوى الرئيسي */}
        <div className="row gy-5 mb-5">
          
          {/* القسم الأول - ابقى على اطلاع (على اليمين) */}
          <div className="col-lg-4 col-md-6">
            <h4 className="footer-heading">ابقى على اطلاع</h4>
            <div className="footer-divider"></div>
            <p className="footer-newsletter-text">
              اشترك للحصول على أحدث المقالات والتحديثات.
            </p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input 
                type="email" 
                placeholder="أدخل بريدك الإلكتروني"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-subscribe">
                اشترك
              </button>
            </form>
          </div>

          {/* القسم الثاني - التصنيفات */}
          <div className="col-lg-2 col-md-3 col-6">
            <h4 className="footer-heading">التصنيفات</h4>
            <div className="footer-divider"></div>
            <ul className="footer-links">
              <li><Link to="/blog?category=إضاءة">إضاءة</Link></li>
              <li><Link to="/blog?category=بورتريه">بورتريه</Link></li>
              <li><Link to="/blog?category=مناظر طبيعية">مناظر طبيعية</Link></li>
              <li><Link to="/blog?category=تقنيات">تقنيات</Link></li>
            </ul>
          </div>

          {/* القسم الثالث - استكشف */}
          <div className="col-lg-2 col-md-3 col-6">
            <h4 className="footer-heading">استكشف</h4>
            <div className="footer-divider"></div>
            <ul className="footer-links">
              <li><Link to="/">الرئيسية</Link></li>
              <li><Link to="/blog">المدونة</Link></li>
              <li><Link to="/about">من نحن</Link></li>
            </ul>
          </div>

          {/* القسم الرابع - الشعار والوصف (على اليسار) */}
          <div className="col-lg-4 col-md-12">
            <div className="d-flex align-items-center gap-3 mb-3 f-reverse">
           <span className='footer-logo'>ع</span>
              <h3 className="footer-title mb-0">عدسة</h3>
            </div>
            <p className="footer-description">
              مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
            </p>
            <div className="social-links">
              <a href="https://youtube.com/@adasah" target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="https://linkedin.com/company/adasah" target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="https://github.com/adasah" target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://twitter.com/adasah" target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="fab fa-x-twitter"></i>
              </a>
            </div>
          </div>

        </div>

        {/* الخط الفاصل */}
        <div className="footer-bottom-divider"></div>

        {/* الجزء السفلي */}
        <div className="row align-items-center py-4">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0 order-2 order-md-1">
            <div className="footer-bottom-links">
              <Link to="/privacy">سياسة الخصوصية</Link>
              <span className="mx-2">•</span>
              <Link to="/terms">شروط الخدمة</Link>
            </div>
          </div>
          <div className="col-md-6 text-center text-md-end order-1 order-md-2 mb-3 mb-md-0">
            <p className="footer-copyright mb-0">
              © 2026 عدسة. صنع بكل <i className="fa-solid fa-heart text-orange-500 heart-footer"></i> جميع الحقوق محفوظة.
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
import { Link } from 'react-router';

export default function NotFound() {
  return (
    <div className="notfound-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            
            {/* رقم 404 */}
            <h1 className="notfound-number">404</h1>

            {/* الأيقونة */}
            <div className="notfound-icon-wrapper">
              <div className="notfound-icon">
                <i className="far fa-frown"></i>
              </div>
              <div className="icon-dot icon-dot-1"></div>
              <div className="icon-dot icon-dot-2"></div>
            </div>

            {/* العنوان */}
            <h2 className="notfound-title">عفواً! الصفحة غير موجودة</h2>

            {/* الوصف */}
            <p className="notfound-description">
              الصفحة التي نبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.
            </p>

            {/* الأزرار */}
            <div className="notfound-buttons">
              <Link to="/" className="btn btn-home">
                <i className="fas fa-home ms-2"></i>
                الذهاب للرئيسية
              </Link>
              <Link to="/blog" className="btn btn-blog">
                <i className="far fa-newspaper ms-2"></i>
                تصفح المقالات
              </Link>
            </div>

            {/* الروابط السفلية */}
            <div className="notfound-footer">
              <p className="help-text">قد تجد هذه مفيدة:</p>
              <div className="footer-links">
                <Link to="/blog">المدونة</Link>
                <span className="separator">•</span>
                <Link to="/about">من نحن</Link>
                <span className="separator">•</span>
                <Link to="/privacy">الخصوصية</Link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
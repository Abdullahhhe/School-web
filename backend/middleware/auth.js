const jwt = require('jsonwebtoken');

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: 'يجب تسجيل الدخول أولاً' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, role }
    next();
  } catch {
    return res.status(401).json({ message: 'جلسة الدخول غير صالحة، سجّل الدخول من جديد' });
  }
}

// يسمح فقط لولي الأمر أو نفس صاحب الحساب بالوصول إلى بيانات طفل معيّن
function requireSelfOrParent(req, res, next) {
  if (req.user.id === req.params.userId || req.user.role === 'parent' || req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ message: 'لا تملك صلاحية الوصول لهذه البيانات' });
}

// يسمح فقط للمدير (admin) بالوصول
function requireAdmin(req, res, next) {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ message: 'هذه الصلاحية مخصّصة للمدير فقط' });
}

module.exports = { requireAuth, requireSelfOrParent, requireAdmin };

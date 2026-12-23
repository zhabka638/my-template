module.exports = function(req, res, next) {
  if (!req.session || !req.session.user_id) {
    return res.redirect('/logreg?authRequired=1');
  }
  next();
};

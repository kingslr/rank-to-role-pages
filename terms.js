// Draft banner switch for terms.html. Kept in its own file because Chrome
// blocks scripts written inside an extension page (Manifest V3's content
// security policy), which showed an error on the extension's Errors page.
// The same file sits next to terms.html in the rank-to-role-pages repo.
//
// Keep it true while the Terms are still being reviewed by a lawyer; false
// (the default) once the page is treated as the live policy.
var SHOW_DRAFT_BANNER = false;
if (SHOW_DRAFT_BANNER) {
  document.getElementById('draft-notice').style.display = 'block';
}

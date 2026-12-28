{
const $=id=>document.getElementById(id);
// GitHub Pages can't receive forms, so this opens the visitor's own email app with the request filled in.
$('form').onsubmit=e=>{e.preventDefault();const v=id=>$(id).value.trim();
 const body=`Name: ${v('f-name')}\nEmail: ${v('f-reach')}\nBusiness or website: ${v('f-site')}\nHelp wanted: ${v('f-need')}\n\n${v('f-more')}`;
 $('sent').textContent='Your email app should open with your request filled in. Press send there. If nothing opens, write to info@dzmedia.com.';
 location.href=`mailto:info@dzmedia.com?subject=${encodeURIComponent('Free web presence review: '+v('f-site'))}&body=${encodeURIComponent(body)}`};
$('yr').textContent=new Date().getFullYear();
}

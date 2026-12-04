// Zentrale Einstellungen. Nach Anlage des Brevo-Anmeldeformulars hier die Formular-URL eintragen (einzige Stelle).
window.ZBH={SIGNUP_URL:"",CHECKOUT:{}};
window.zbhSignup=function(hub){var u=window.ZBH.SIGNUP_URL;if(!u){alert("Die Anmeldung wird gerade eingerichtet. Bitte in Kürze erneut versuchen.");return false;}window.location.href=u+(u.indexOf("?")>0?"&":"?")+"hub="+encodeURIComponent(hub)+"&src="+encodeURIComponent(new URLSearchParams(location.search).get("src")||"direkt");return false;};

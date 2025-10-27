
document.addEventListener('DOMContentloaded', function () {
   const navToggle = 
document.getElementById('nav-toggle');
   const mainNav = 
document.querySelector('nav .main-nav');

if (navToggle && mainNav) {
    navToggle.addEventListener('click', function(e) {
     const isOpen = 
    mainNav.classList.toggle('open');

    navToogle.setAttribute('aria-expanded',String(isOpen));

    if (isOpen) mainNav.style.display = 'flex';
    else mainNav.style.display = '';
    });

mainNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () =>
    {
        if (mainNav.classList.contains('open')) {
            mainNav.classList.remove('open');
            mainNav.style.display = '';

            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
});

   document.addEventListener('click', (e) => {
    if (!
        e.target.closest('.header-inner') &&
        mainNav.classList.contains('open')){

            mainNav.classList.remove('open');
            mainNav.style.display = '';

            navToggle.setAttribute('aria-expanded','false');        
        }
    });
}

    //  contact form
    const form =
        document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit',
            function (e) {
                e.preventDefault();

                // open mail client with form values
                const name =
                    (document.getElementById('name') ||
                        {}).value || '';
                const email =
                    (document.getElementById('email') ||
                        {}).value || '';
                const message =
                    (document.getElementById('message') ||
                        {}).value || '';
                if (!name.trim() || !email.trim() || !message.trim()) {
                    alert('please fill all fields before sending.');
                    return;
                }

                const to = 'ugwugabriel397@gmail.com';
                const subject =
                    encodeURIComponent('Website inquiry from' + name);
                const body =
                    encodeURIComponent('Name: ' + name + 'Email: ' + email + ' ' + message);
                window.location.href = `mailto:${to}?
    subject=${subject}&body=${body}`;
    const btn = 
    form.querySelector('button[type="submit"]');
    if (btn) { const original = 
        btn.textContent;
        btn.textContent='Opening mail client...'; btn.disabled=true;
        setTimeout(()=>{btn.textContent=original; btn.disabled=false;},2500); }
    });
}
});
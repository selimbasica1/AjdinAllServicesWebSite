// Hamburger Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const dropdownToggle = document.querySelector('.dropdown-toggle');
const dropdown = document.querySelector('.dropdown');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
            if (dropdown) dropdown.classList.remove('active');
        }
    });
    
    // Mobile dropdown toggle
    if (dropdownToggle) {
        dropdownToggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 968) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    }
    
    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a:not(.dropdown-toggle)');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
            if (dropdown) dropdown.classList.remove('active');
        });
    });
    
    // Close menu when clicking backdrop
    navMenu.addEventListener('click', (e) => {
        if (e.target === navMenu && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
            if (dropdown) dropdown.classList.remove('active');
        }
    });
}








// Scroll Down Arrow - nestaje kada scrolluješ
const scrollDown = document.querySelector('.scroll-down');
const backToTop = document.getElementById('backToTop');

// Smooth scroll na klik
scrollDown.addEventListener('click', () => {
    window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
    });
});

// Back to Top funkcionalnost
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Scroll detection
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Scroll Down Arrow - nestaje nakon 200px
    if (currentScroll > 200) {
        scrollDown.classList.add('hidden');
    } else {
        scrollDown.classList.remove('hidden');
    }
    
    // Back to Top Button - pojavljuje se nakon 300px
    if (currentScroll > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
    
    lastScroll = currentScroll;
});


// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// Contact Form Handling with EmailJS
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

// Initialize EmailJS - STAVI SVOJ PUBLIC KEY
emailjs.init("yNHj_ixiOvP5kPTv4"); // <-- Zamijenite!

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Disable button
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Sending...</span>';
        submitBtn.disabled = true;
        
        // Template params - OVI NAZIVI MORAJU ODGOVARATI TEMPLATE VARIABLES
        const templateParams = {
            from_name: document.getElementById('name').value,
            from_email: document.getElementById('email').value,
            subject: document.getElementById('subject').value || 'No subject',
            message: document.getElementById('message').value
        };
        
        // Send email - STAVI SVOJ SERVICE_ID i TEMPLATE_ID
        emailjs.send('service_p8tspgr', 'template_u0kh3x5', templateParams)
            .then(function(response) {
                console.log('SUCCESS!', response.status);
                
                contactForm.style.display = 'none';
                formSuccess.classList.add('active');
                
                setTimeout(() => {
                    contactForm.reset();
                    contactForm.style.display = 'block';
                    formSuccess.classList.remove('active');
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;
                }, 5000);
                
            }, function(error) {
                console.log('FAILED...', error);
                alert('Failed to send message. Please try again or email me at ajdincuts@gmail.com');
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            });
    });
}


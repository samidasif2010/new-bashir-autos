// Smooth scroll to services section
function scrollToServices() {
    const servicesSection = document.getElementById('services');
    servicesSection.scrollIntoView({ behavior: 'smooth' });
}

// Contact alert
function contactAlert() {
    alert('Please contact us via Phone: 03166195603 or WhatsApp for booking appointments!');
    window.open('https://wa.me/923166195603', '_blank');
}

// Smooth scrolling for all navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
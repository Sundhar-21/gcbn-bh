// static/script.js
document.addEventListener('DOMContentLoaded', () => {
    const roles = document.querySelectorAll('.role');
    const roleInput = document.getElementById('role');
    const selectedText = document.querySelector('.selected-role');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    // Role selection logic
    roles.forEach(role => {
        role.addEventListener('click', () => {
            roles.forEach(r => r.classList.remove('selected'));
            role.classList.add('selected');
            const selectedRole = role.dataset.role;
            roleInput.value = selectedRole;
            selectedText.textContent = `Selected: ${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}`;
        });
    });

    // Hamburger menu toggle
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
});
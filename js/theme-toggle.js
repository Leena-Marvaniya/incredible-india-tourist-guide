
class ThemeToggle {
    constructor() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.currentTheme = localStorage.getItem('theme') || 'light';
        
        this.init();
    }
    
    init() {
        
        this.setTheme(this.currentTheme);
        
        
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
        

        this.themeToggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.toggleTheme();
            }
        });
    }
    
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(this.currentTheme);
        
        this.addToggleAnimation();
    }
    
    setTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
            document.body.classList.remove('light-mode');
        } else {
            document.body.classList.add('light-mode');
            document.body.classList.remove('dark-mode');
        }
        
    
        localStorage.setItem('theme', theme);
        
    
        this.themeToggle.setAttribute('aria-label', 
            theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
    
    addToggleAnimation() {
        
        this.themeToggle.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.themeToggle.style.transform = 'scale(1)';
        }, 150);
        
    
        document.documentElement.style.opacity = '0.9';
        setTimeout(() => {
            document.documentElement.style.opacity = '1';
        }, 150);
    }
}


document.addEventListener('DOMContentLoaded', () => {
    new ThemeToggle();
});


if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {

    if (!localStorage.getItem('theme')) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
    }
}


window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem('theme')) { 
        const newTheme = e.matches ? 'dark' : 'light';
        document.body.classList.toggle('dark-mode', newTheme === 'dark');
    }
});
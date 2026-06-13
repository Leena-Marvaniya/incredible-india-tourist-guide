document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            
            const errorElements = document.querySelectorAll('.error-message');
            errorElements.forEach(element => {
                element.textContent = '';
            });
            
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            let isValid = true;
            
        
            if (name === '') {
                document.getElementById('nameError').textContent = 'Name is required';
                isValid = false;
            }
            
            
            if (email === '') {
                document.getElementById('emailError').textContent = 'Email is required';
                isValid = false;
            } else if (!isValidEmail(email)) {
                document.getElementById('emailError').textContent = 'Please enter a valid email address';
                isValid = false;
            }
            

            if (phone === '') {
                document.getElementById('phoneError').textContent = 'Phone number is required';
                isValid = false;
            } else if (!/^[0-9]{10}$/.test(phone)) {
                document.getElementById('phoneError').textContent = 'Enter a valid 10-digit phone number';
                isValid = false;
            }

             
             if (subject === '') {
                document.getElementById('subjectError').textContent = 'Subject is required';
                isValid = false;
            }

        
            if (message === '') {
                document.getElementById('messageError').textContent = 'Message is required';
                isValid = false;
            }
            
            
            if (isValid) {
                document.getElementById('successMessage').textContent = 'Thank you for your message! We will get back to you soon.';
                document.getElementById('successMessage').style.display = 'block';
                document.getElementById('contactForm').reset();
                
            
                setTimeout(() => {
                    document.getElementById('successMessage').style.display = 'none';
                }, 5000);
            }
        });
        
        
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }
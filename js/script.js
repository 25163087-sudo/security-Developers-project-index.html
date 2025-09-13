 <script>
        // Slider functionality
        

document.addEventListener('DOMContentLoaded', function() {
            let currentSlide = 0;
            const slides = document.querySelector('.slides');
            const dots = document.querySelectorAll('.slider-dot');
            const totalSlides = 3;
            
            // Function to go to a specific slide
            function goToSlide(n) {
                currentSlide = (n + totalSlides) % totalSlides;
                slides.style.transform = `translateX(-${currentSlide * 33.33}%)`;
                
                // Update dots
                dots.forEach((dot, index) => {
                    if (index === currentSlide) {
                        dot.classList.add('active');
                    } else {

                        dot.classList.remove('active');
                    }
                });
            }
            
            // Add click events to dots
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    goToSlide(index);
                });
            });
            
            // Auto slide every 5 seconds
            setInterval(() => {
                goToSlide(currentSlide + 1);
            }, 5000);
            
            // Form validation
            const loginForm = document.getElementById('loginForm');
            const registerForm = 

document.getElementById('registerForm');
            
            if (loginForm) {
                loginForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const email = document.getElementById('email').value;
                    const password = document.getElementById('password').value;
                    
                    if (validateEmail(email) && validatePassword(password)) {
                        alert('تم تسجيل الدخول بنجاح!');
                        loginForm.reset();
                    } else {
                        alert('يرجى إدخال بيانات صحيحة');
                    }
                });

            }
            
            if (registerForm) {
                registerForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const name = document.getElementById('reg-name').value;
                    const email = document.getElementById('reg-email').value;
                    const password = document.getElementById('reg-password').value;
                    const confirmPassword = document.getElementById('reg-confirm').value;
                    
                    if (name.length < 3) {

                        alert('الاسم يجب أن يكون أكثر من 3 أحرف');
                        return;
                    }
                    
                    if (!validateEmail(email)) {
                        alert('يرجى إدخال بريد إلكتروني صحيح');
                        return;
                    }
                    
                    if (!validatePassword(password)) {
                        alert('كلمة المرور يجب أن تكون على الأقل 6 أحرف');
                        return;
                    }
                    
                    if (password !== confirmPassword) {
                        alert('كلمتا المرور غير متطابقتين');

                        return;
                    }
                    
                    alert('تم إنشاء الحساب بنجاح!');
                    registerForm.reset();
                });
            }
            
            function validateEmail(email) {
                const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return re.test(email);
            }
            
            function validatePassword(password) {
                return password.length >= 6;
            }
        });
    </script>
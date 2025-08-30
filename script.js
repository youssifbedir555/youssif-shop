
        let cartCount = 0;
        const cartCountElement = document.querySelector('.cart-count');
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        
        addToCartButtons.forEach(button => {
            button.addEventListener('click', ( ) => {
                cartCount++;
                cartCountElement.textContent = cartCount;
                button.textContent = 'Added!';
                button.style.background = '#27ae60';
                
                setTimeout(() => {
                    button.textContent = 'Add to Cart';
                    button.style.background = '#2c3e50';
                }, 1500);
            });
        });
        const filterButtons = document.querySelectorAll('.filter-btn');
        const products = document.querySelectorAll('.product');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                     
                const filter = button.getAttribute('data-filter');
                
                products.forEach(product => {
                    if (filter === 'all' || product.getAttribute('data-category') === filter) {
                        product.style.display = 'block';
                    } else {
                        product.style.display = 'none';
                    }
                });
            })
        });


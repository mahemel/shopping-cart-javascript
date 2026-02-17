const products = [
    {
        id: 1,
        image: 'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAU2024Sept/CleaningTool_2x._SY232_CB563137408_.jpg',
        title: 'Cleaning Tools',
        price: 84.25,
    },
    {
        id: 2,
        image: 'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAU2024Sept/HomeStorage_2x._SY232_CB563137408_.jpg',
        title: 'Home Storage',
        price: 64.25,
    },
    {
        id: 3,
        image: 'https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAU2024Sept/HomeDecor_2x._SY232_CB563137408_.jpg',
        title: 'Home Decor',
        price: 91,
    },
    {
        id: 4,
        image: 'https://images-na.ssl-images-amazon.com/images/G/01/DiscoTec/2024/HomeLifestyle/HomeSummerFlip/Homepage/QuadCards/Home_Flip_Summer_2024_315_HP_NewArrivals_QuadCard_D_01_2x._SY232_CB555960040_.jpg',
        title: 'Kitchen & Dining',
        price: 54,
    },
    {
        id: 5,
        image: 'https://images-na.ssl-images-amazon.com/images/G/01/DiscoTec/2024/HomeLifestyle/HomeSummerFlip/Homepage/QuadCards/Home_Flip_Summer_2024_316_HP_NewArrivals_QuadCard_D_02_2x._SY232_CB555960040_.jpg',
        title: 'Home Improvement',
        price: 108,
    },
];


for(let product of products) {
    const productContainer = document.getElementById('productLists');

    const cardElement = document.createElement('div');
    cardElement.classList.add('card', 'p-3', 'shadow-xl', 'rounded-md');
    cardElement.setAttribute('data-id', product.id)

    const card = `
        <img src="${product.image}" alt="${product.title}">

        <h3 class="font-bold text-lg text-center mt-4">${product.title}</h3>
        <h4 class="text-center mb-3">Price $<span class="product-price">${product.price}</span></h4>

        <div class="flex justify-between gap-2">
            <button type="button" class="bg-green-600 py-2 text-[12px] rounded-lg w-full cursor-pointer text-white wishlist-btn-card" data-id="${product.id}">Add to Wishlist</button>
            <button type="button" class="bg-cyan-700 py-2 text-[12px] rounded-lg w-full cursor-pointer text-white add-to-cart-btn">Add to Cart</button>
        </div>
    `;
    cardElement.innerHTML = card;
    productContainer.appendChild(cardElement);

}



const productLists = document.getElementById('productLists');
const wishListItems = [];

productLists.addEventListener('click', (event) => {

    const targetBtn = event.target.closest('.wishlist-btn-card');

    if(targetBtn && productLists.contains(targetBtn)) {

        const productId = parseInt(targetBtn.dataset.id);
        const product = products.find(prod => prod.id === productId);   

        if( !targetBtn.dataset.wish ||  targetBtn.dataset.wish === 'false') {   
            wishListItems.push(product);
            
            document.getElementById('wishlist-item').innerText = wishListItems.length;
            targetBtn.innerText = 'Added in wishlist';
            targetBtn.dataset.wish = 'true';
        } 
        else {
            const index = wishListItems.indexOf(product);
            if (index > -1) {
                wishListItems.splice(index, 1);

                targetBtn.innerText = 'Add to wishlist';
                targetBtn.dataset.wish = 'false';
            }

        }

        document.getElementById('wishlist-item').innerText = wishListItems.length;
        updateWishlist(wishListItems);

    }
});



function updateWishlist(wishlist) {
    const wishListContainer = document.getElementById('wishlist');
    if(wishlist.length) {
        wishListContainer.style.display = 'block';
        const wishListEl = document.getElementById('wishLists');
        wishListEl.innerHTML = ''
        wishlist.forEach(wish => {

            const cardElement = document.createElement('div');
            cardElement.classList.add('card', 'p-3', 'shadow-xl', 'rounded-md');
            cardElement.setAttribute('data-id', wish.id)

            const card = `
                <img src="${wish.image}" alt="${wish.title}">

                <h3 class="font-bold text-lg text-center mt-4">${wish.title}</h3>
                <h4 class="text-center mb-3">Price $<span class="product-price">${wish.price}</span></h4>

                <div class="flex justify-center gap-2">
                    <button type="button" class="bg-cyan-700 py-2 text-[12px] rounded-lg w-full cursor-pointer text-white add-to-cart-btn">Add to Cart</button>
                </div>
            `;
            cardElement.innerHTML = card;
            wishListEl.appendChild(cardElement);
        })
    } 
    else {
        wishListContainer.style.display = 'none';
    }
}


// Format tiền Việt
function formatVND(number) {
    return Number(number).toLocaleString('vi-VN') + " ₫";
}

// Lấy carousel inner
let carouselInner = document.querySelector("#carouselExample .carousel-inner");

// Lấy tất cả tab
let tabs = document.querySelectorAll(".nav-tabs .nav-link");

// Render carousel
function renderCarousel(products) {
    if (!carouselInner) return;
    carouselInner.innerHTML = "";

    const cardsPerSlide = 4;

    for (let i = 0; i < products.length; i += cardsPerSlide) {
        let slideProducts = products.slice(i, i + cardsPerSlide);
        let slideHTML = `<div class="carousel-item${i === 0 ? ' active' : ''}"><div class="row">`;

        slideProducts.forEach(p => {
            slideHTML += `
            <div class="col-md-3">
                <div class="card text-center h-100">
                    <img src="./img/${p.hinh}" alt="${p.ten}" class="product-img" />
                    <div class="rating mb-1">★★★★☆</div>
                    <div class="product-name">${p.ten}</div>
                    <div class="price mt-auto">
                        <span class="old-price">${formatVND(p.giaCu)}</span>
                        <span class="new-price">${formatVND(p.gia)}</span>
                    </div>
                    <div class="d-flex justify-content-around my-3">
                        <button class="btn btn-outline-primary btn-sm" onclick="detail(${p.id})">Chi tiết</button>
                        <button class="btn btn-primary btn-sm" onclick="addCart(this)">Mua Ngay</button>
                    </div>
                </div>
            </div>`;
        });

        slideHTML += `</div></div>`;
        carouselInner.innerHTML += slideHTML;
    }
}

// Click tab
tabs.forEach(tab => {
    tab.addEventListener("click", function() {
        tabs.forEach(t => t.classList.remove("active"));
        this.classList.add("active");

        let brand = this.textContent.trim().toLowerCase();

        if (brand === "tất cả") {
            renderCarousel(product);
        } else {
            let filtered = product.filter(p => p.danhMuc === brand);
            renderCarousel(filtered);
        }
    });
});

// Render lần đầu tiên
renderCarousel(product);

// Chuyển đến trang chi tiết
function detail(id) {
    window.location.href = `detail.html?id=${id}`;
}


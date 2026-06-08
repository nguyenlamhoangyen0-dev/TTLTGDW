function formatVND(number) {
    return Number(number).toLocaleString('vi-VN') + " đ";
}

// kiểm tra element tồn tại trước khi render
let spbc = document.getElementById("spbc");

if (spbc && typeof product !== "undefined") {

    for (let i = 0; i < product.length; i++) {

        spbc.innerHTML += `
            <div class="col-md-3">
                <div class="card text-center h-100">

                    <img 
                        src="./img/${product[i].hinh}" 
                        alt="${product[i].ten}" 
                        class="product-img"
                    />

                    <div class="rating mb-1">★★★★☆</div>

                    <div class="product-name">
                        ${product[i].ten}
                    </div>

                    <div class="price mt-auto">
                        <span class="old-price">
                            ${formatVND(product[i].giaCu)}
                        </span>

                        <span class="new-price">
                            ${formatVND(product[i].gia)}
                        </span>
                    </div>

                    <div class="d-flex justify-content-around my-3">

                        <button 
                            class="btn btn-outline-primary btn-sm"
                            onclick="detail(${product[i].id})"
                        >
                            Chi tiết
                        </button>

                        <button 
                            class="btn btn-primary btn-sm"
                            onclick="addCart(this)"
                        >
                            Mua Ngay
                        </button>

                    </div>

                </div>
            </div>
        `;
    }
}

function detail(i) {
    window.location.href = `detail.html?id=${i}`;
}
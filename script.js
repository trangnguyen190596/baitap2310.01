/* Thiết lập font chữ và màu nền */
body {
    font-family: 'Montserrat', sans-serif;
    margin: 0;
    padding: 0;
    line-height: 1.6;
    color: #333;
    background-color: #f8f8f8;
}

/* Định dạng Logo và Header */
.header {
    background-color: white;
    padding: 20px 0;
    text-align: center;
    border-bottom: 3px solid #e83e8c; /* Đường viền màu hồng */
}

.logo-container {
    padding: 10px;
}

.logo {
    width: 150px; /* Điều chỉnh kích thước logo */
    height: auto;
    margin-bottom: 10px;
}

.header h1 {
    color: #e83e8c; /* Màu chữ hồng */
    font-size: 2.5em;
    margin: 0;
}

.tagline {
    color: #d42b78;
    font-size: 1.1em;
    font-weight: 500;
}

/* Phần Banner (Hình ảnh xe khách màu hồng) */
.hero-banner {
    background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), 
                url('xe-khach-hong.jpg') no-repeat center center/cover; /* GIẢ LẬP: Thay 'xe-khach-hong.jpg' bằng hình ảnh thực tế */
    color: white;
    text-align: center;
    padding: 150px 20px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.hero-banner h2 {
    font-size: 2em;
    margin-top: 0;
}

/* Nút Kêu gọi Hành động (CTA) */
.cta-button {
    display: inline-block;
    background-color: #e83e8c; /* Màu hồng đậm */
    color: white;
    text-decoration: none;
    padding: 15px 40px;
    border-radius: 50px;
    font-weight: bold;
    font-size: 1.1em;
    transition: background-color 0.3s;
    margin-top: 20px;
    border: none;
    cursor: pointer;
}

.cta-button:hover {
    background-color: #d42b78; /* Hồng nhạt hơn khi hover */
}

/* Phần Phân khúc giá */
.price-segments {
    display: flex;
    justify-content: center;
    gap: 30px;
    padding: 60px 20px;
    background-color: white;
}

.segment-card {
    background-color: #fefefe;
    border: 1px solid #e83e8c;
    border-radius: 10px;
    padding: 30px;
    width: 45%;
    max-width: 400px;
    text-align: center;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s;
}

.segment-card:hover {
    transform: translateY(-10px);
}

.segment-card h3 {
    color: #d42b78;
    font-size: 1.5em;
    margin-top: 0;
    border-bottom: 2px solid #f09cc9;
    padding-bottom: 10px;
}

.price-box {
    background-color: #ffefff; /* Nền màu hồng rất nhạt */
    padding: 15px;
    margin: 15px 0;
    border-radius: 8px;
    border: 1px dashed #e83e8c;
}

.price-label {
    display: block;
    color: #333;
    font-size: 0.9em;
}

.price-amount {
    color: #e83e8c; /* Giá vé màu hồng nổi bật */
    font-size: 2.2em;
    font-weight: 700;
}

.segment-card ul {
    list-style: none;
    padding: 0;
    text-align: left;
    margin-bottom: 25px;
}

.segment-card ul li {
    padding: 8px 0;
    border-bottom: 1px dotted #ccc;
}

/* Nút CTA phụ */
.secondary-cta {
    background-color: #555;
}

.secondary-cta:hover {
    background-color: #333;
}

/* Phần Đặt vé (Form) */
.booking-section {
    background-color: #e83e8c; /* Màu nền hồng cho form */
    color: white;
    padding: 60px 20px;
    text-align: center;
}

.booking-section h2 {
    font-size: 2em;
}

.booking-form input, 
.booking-form select {
    width: 90%;
    max-width: 450px;
    padding: 15px;
    margin: 10px 0;
    border: none;
    border-radius: 5px;
    font-size: 1em;
}

.booking-form button[type="submit"] {
    background-color: #ffc107; /* Màu vàng nổi bật để tương phản */
    color: #333;
    padding: 15px 50px;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    font-weight: bold;
    font-size: 1.1em;
    margin-top: 20px;
    transition: background-color 0.3s;
}

.booking-form button[type="submit"]:hover {
    background-color: #ff9800;
}

/* Phần Chân trang */
.footer {
    background-color: #333;
    color: white;
    text-align: center;
    padding: 30px 20px;
    font-size: 0.9em;
}

.footer p {
    margin: 5px 0;
}

/* Responsive cho màn hình nhỏ */
@media (max-width: 768px) {
    .price-segments {
        flex-direction: column;
        align-items: center;
    }
    
    .segment-card {
        width: 100%;
        margin-bottom: 20px;
    }

    .hero-banner {
        padding: 80px 20px;
    }
}

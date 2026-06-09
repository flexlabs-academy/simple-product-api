# Simple Product API Viewer - Student Starter

Materi: **API Concept & Data Integration Overview**  
Durasi: **Video 1 Jam**

Project ini dibuat untuk membantu teman-teman memahami bagaimana frontend berkomunikasi dengan backend menggunakan API.

## Learning Goals

Dalam praktik ini, teman-teman akan belajar:

1. Frontend to backend data flow
2. Request using JavaScript
3. Response handling
4. Basic API concept
5. JSON overview
6. Using AI to explain APIs
7. AI API integration concept

## Project Output

Di akhir praktik, teman-teman akan punya halaman web yang bisa:

- Request data produk dari backend PHP
- Backend membaca data dari MySQL
- Backend mengirim data dalam format JSON
- JavaScript menerima dan menampilkan data ke UI
- Menampilkan raw JSON response
- Mensimulasikan konsep AI API integration

## Folder Structure

```txt
simple-product-api-viewer/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
├── api/
│   ├── products.php
│   └── ai-suggestion.php
├── config/
│   └── database.php
├── database.sql
└── README.md
```

## Setup Instructions

### 1. Copy folder project

Copy folder ini ke dalam folder web server lokal.

Contoh XAMPP:

```txt
C:/xampp/htdocs/simple-product-api-viewer
```

Contoh Laragon:

```txt
C:/laragon/www/simple-product-api-viewer
```

### 2. Import database

Buka phpMyAdmin, lalu import file:

```txt
database.sql
```

Database yang akan dibuat:

```txt
simple_product_api
```

### 3. Check database connection

Buka file:

```txt
config/database.php
```

Pastikan value ini sesuai dengan komputer teman-teman:

```php
$host = 'localhost';
$username = 'root';
$password = '';
$database = 'simple_product_api';
```

### 4. Open project

Buka browser:

```txt
http://localhost/simple-product-api-viewer
```

## Practice Steps

### Step 1 - Complete database connection

File:

```txt
config/database.php
```

Tugas:

- Buat koneksi MySQL menggunakan `mysqli`
- Cek apakah koneksi gagal
- Set charset ke `utf8mb4`

### Step 2 - Complete Products API

File:

```txt
api/products.php
```

Tugas:

- Buat query `SELECT`
- Jalankan query ke database
- Convert result menjadi array
- Return response menggunakan `json_encode()`

Expected response format:

```json
{
  "success": true,
  "message": "Product data loaded successfully.",
  "data": []
}
```

### Step 3 - Complete JavaScript request

File:

```txt
assets/js/app.js
```

Tugas:

- Gunakan `fetch("api/products.php")`
- Ubah response menjadi JSON menggunakan `response.json()`
- Tampilkan raw JSON ke area preview
- Tampilkan data produk ke UI

### Step 4 - Complete AI suggestion simulation

Files:

```txt
api/ai-suggestion.php
assets/js/app.js
```

Tugas:

- Buat endpoint simulasi AI suggestion
- JavaScript request ke endpoint tersebut
- Tampilkan response suggestion ke UI

## Important Concept

Flow utama dari project ini:

```txt
Frontend Page
↓
JavaScript fetch()
↓
PHP API Endpoint
↓
MySQL Database
↓
JSON Response
↓
Display Data in UI
```

## AI Prompt Practice

Teman-teman bisa minta AI menjelaskan flow API dengan prompt ini:

```txt
Explain this API flow in simple language: HTML page sends request using JavaScript fetch, PHP reads data from MySQL, PHP returns JSON response, and JavaScript displays the data in the UI.
```

# simple-product-api
# simple-product-api

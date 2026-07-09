# NTS Dashboard PX Frontend

Đây là source frontend của dự án NTS Dashboard PX, xây dựng bằng React + Tailwindcss + TypeScript + Vite + Yup & Formik + Zutand.

Demo: https://dashboard.hcmict.com.vn/

## Yêu cầu

- Node.js 20+
- npm 10+
- Docker 24+

## Clone Repository

Repository chính của dự án là:

```bash
git clone https://github.com/lehungvuong2004/NTS-Dashboard-PX-FE.git
cd NTS-Dashboard-PX-FE
```

## Chạy bằng Docker

### 1. Build image

```bash
docker build -t nts-dashboard-px-fe .
```

### 2. Chạy container

```bash
docker run -d --name nts-dashboard-px-fe -p 3000:3000 nts-dashboard-px-fe
```

Sau khi container chạy, mở:

- http://localhost:3000

### 3. Dừng và xóa container

```bash
docker stop nts-dashboard-px-fe
docker rm nts-dashboard-px-fe
docker image rm nts-dashboard-px-fe
```

## Chạy ở môi trường development

```bash
npm install
npm run dev
```

Sau đó mở trình duyệt tại:

- http://localhost:5173

## Build bản production

```bash
npm install
npm run build
npm run preview
```

Truy cập:

- http://localhost:4173

## Cập nhật source code

Nếu bạn đã clone repo trước đó, có thể cập nhật mã mới bằng các lệnh sau:

```bash
git pull origin main
```

Nếu đang ở nhánh khác, hãy kiểm tra trước:

```bash
git branch
git status
git pull origin main
```

Sau khi pull xong, cài lại dependency nếu cần:

```bash
npm install
```

## Nếu cần truyền biến môi trường

Nếu dự án của bạn cần biến môi trường khi build hoặc chạy, có thể truyền như sau:

```bash
docker run -d --name nts-dashboard-px-fe -p 3000:3000 -e VITE_API_URL=http://localhost:8080 nts-dashboard-px-fe
```

## Lưu ý về API và quyền truy cập

Một số trang trong hệ thống được kết nối với API để lấy dữ liệu thực tế. Vì lý do bảo mật, phân quyền hoặc phụ thuộc vào môi trường backend, các trang này có thể bị khóa hoặc không hiển thị đầy đủ khi chỉ xem source code.

Do đó, để hiểu và kiểm tra giao diện tốt nhất, nên ưu tiên:
- đọc source code frontend để nắm cấu trúc component, route và logic hiển thị
- xem demo trực tiếp tại https://dashboard.hcmict.com.vn/
- kết hợp với API backend nếu cần kiểm tra dữ liệu thật

## Ghi chú về Dockerfile

Dockerfile hiện tại:

- dùng Node.js 20 Alpine để build ứng dụng Vite
- chạy lệnh npm run build
- phục vụ thư mục dist bằng tiện ích serve trên cổng 3000

## Troubleshooting

- Nếu cổng 3000 đã được dùng, đổi sang cổng khác:

```bash
docker run -d --name nts-dashboard-px-fe -p 3001:3000 nts-dashboard-px-fe
```

- Nếu cần rebuild lại sau khi chỉnh sửa code:

```bash
docker build --no-cache -t nts-dashboard-px-fe .
```


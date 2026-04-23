# Quy Tắc Bắt Buộc

Các quy tắc này áp dụng cho **mọi** thay đổi trong dự án, không có ngoại lệ.

## 1. Screenshot & So sánh Design

- Sau mỗi thay đổi lớn (new section, layout update, component refactor), **phải** chụp screenshot trang đang chạy trên localhost
- So sánh trực tiếp với ảnh design gốc (`status.app__ref=godly.png`) và ghi nhận điểm khác biệt
- Nếu có sai lệch rõ ràng về spacing, màu sắc, hoặc typography → sửa trước khi tiếp tục
- Screenshot lưu tại `screenshots/` với tên theo format `YYYY-MM-DD_<tên-section>.png`

## 2. Mobile-First Bắt Buộc

- **Mọi** component phải được viết mobile-first: bắt đầu từ breakpoint `sm` (375px) rồi mở rộng lên `md`, `lg`, `xl`
- Không được merge/commit code nếu layout bị vỡ ở viewport 375px, 390px (iPhone), 430px (iPhone Pro Max)
- Test responsive trên 3 breakpoint tối thiểu: `375px` / `768px` / `1440px`
- Touch targets tối thiểu `44×44px` cho mọi button và link
- Navigation mobile phải có hamburger menu hoạt động đúng

## 3. Scroll Animation Bắt Buộc

- **Mọi section** trên tất cả các trang phải có animation khi scroll vào viewport
- Sử dụng Framer Motion `whileInView` + `viewport={{ once: true, margin: "-80px" }}`
- Animation mặc định nếu không có chỉ định riêng:

```typescript
const sectionVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } }
}
```

- Cards trong grid/list phải stagger (delay 0.08s mỗi item)
- Không dùng CSS-only animation cho scroll effects — dùng Framer Motion để đồng nhất

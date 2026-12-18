# Hạch toán kế toán, chia thặng dư và kê khai thuế Hợp tác xã

> **Nhóm chuyên môn:** Nông nghiệp, OCOP, HTX & ESG Xanh | **Kho độc lập:** `vbc-official/agr-cooperative-accounting-tax` | **Giấy phép:** MIT

Hướng dẫn tổ chức bộ máy kế toán Hợp tác xã theo Thông tư 24/2017/TT-BTC (hoặc Thông tư 133/2016/TT-BTC), tách bạch doanh thu giao dịch nội bộ với thành viên và giao dịch bên ngoài, áp dụng ưu đãi thuế TNDN/GTGT nông nghiệp và phân phối thu nhập cuối năm.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Hạch toán kế toán, chia thặng dư và kê khai thuế Hợp tác xã** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Kế toán Hợp tác xã nông nghiệp mới thành lập cần thiết lập hệ thống sổ sách, tài khoản kế toán và chính sách thuế đúng quy định.
- HTX có cả hoạt động bán vật tư/dịch vụ cho thành viên (giao dịch nội bộ) lẫn bán nông sản ra thị trường bên ngoài, cần tách doanh thu để hưởng miễn giảm thuế TNDN.
- Cuối năm tài chính, Ban quản trị cần tính toán trích lập Quỹ chung không chia, chia thặng dư theo mức độ sử dụng dịch vụ và theo vốn góp.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `agr-cooperative-accounting-tax` để thực hiện: Hạch toán kế toán, chia thặng dư và kê khai thuế Hợp tác xã."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Hạch toán kế toán, chia thặng dư và kê khai thuế Hợp tác xã."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Hạch toán kế toán, chia thặng dư và kê khai thuế Hợp tác xã."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Thông tư 24/2017/TT-BTC hướng dẫn Chế độ kế toán Hợp tác xã, Liên hiệp hợp tác xã (hoặc Thông tư 133/2016/TT-BTC nếu HTX lựa chọn áp dụng).
- Luật Hợp tác xã 2023 (các quy định về tài sản, tài chính, Quỹ chung không chia và phân phối thu nhập).
- Luật Thuế TNDN (ưu đãi thuế suất 10% hoặc miễn thuế đối với thu nhập từ trồng trọt, chăn nuôi, nuôi trồng thủy sản của HTX), Luật Thuế GTGT (đối tượng không chịu thuế ở khâu tự sản xuất bán ra và mức 5% ở khâu kinh doanh thương mại theo phương pháp khấu trừ).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Quy mô & chế độ kế toán** | Chế độ kế toán đang áp dụng (TT24/2017 hay TT133/2016), phương pháp tính thuế GTGT (khấu trừ hay trực tiếp). |
| **Dữ liệu giao dịch nội bộ & bên ngoài** | Doanh thu, chi phí từ việc cung ứng dịch vụ/sản phẩm cho thành viên so với khách hàng không phải thành viên. |
| **Chứng từ đầu vào nông sản** | Hóa đơn mua vật tư, bảng kê thu mua nông sản từ thành viên/nông dân (Mẫu 01/TNDN), chứng từ thanh toán. |
| **Điều lệ HTX về phân phối** | Tỷ lệ trích Quỹ chung không chia, Quỹ đầu tư phát triển, tỷ lệ chia theo mức độ sử dụng dịch vụ và theo vốn góp. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Quy mô & chế độ kế toán": "<Chế độ kế toán đang áp dụng (TT24/2017 hay TT133>",
  "Dữ liệu giao dịch nội bộ & bên ngoài": "<Doanh thu, chi phí từ việc cung ứng dịch vụ/sản >",
  "Chứng từ đầu vào nông sản": "<Hóa đơn mua vật tư, bảng kê thu mua nông sản từ >",
  "Điều lệ HTX về phân phối": "<Tỷ lệ trích Quỹ chung không chia, Quỹ đầu tư phá>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Thiết lập hệ thống tài khoản và sổ sách kế toán HTX
  - Lựa chọn chế độ kế toán phù hợp (TT24/2017/TT-BTC gọn nhẹ cho HTX nhỏ, hoặc TT133/2016/TT-BTC nếu hoạt động đa ngành) và đăng ký với cơ quan thuế nếu cần.
  - Mở sổ chi tiết theo dõi riêng vốn góp thành viên, Quỹ chung không chia, giao dịch nội bộ (TK 511/632 chi tiết) và giao dịch bên ngoài.

### Bước 2: Xác định nghĩa vụ thuế GTGT và thuế TNDN đặc thù nông nghiệp
  - Phân loại rõ hàng hóa nông sản chưa qua chế biến hoặc chỉ sơ chế thông thường do HTX tự trồng/nuôi bán ra (không chịu thuế GTGT) với hàng mua đi bán lại cho tổ chức/doanh nghiệp (không phải kê khai, tính nộp GTGT ở khâu thương mại theo TT219/2013).
  - Tách riêng thu nhập từ hoạt động trồng trọt, chăn nuôi, nuôi trồng thủy sản, dịch vụ nông nghiệp trực tiếp (được miễn hoặc ưu đãi thuế TNDN) với thu nhập thương mại khác.

### Bước 3: Hạch toán giao dịch thu mua nông sản từ thành viên và nông dân
  - Lập Bảng kê thu mua hàng hóa, dịch vụ mua vào không có hóa đơn (Mẫu 01/TNDN) kèm chứng từ chi tiền hợp lệ khi thu mua nông sản thô của xã viên.
  - Theo dõi công nợ ứng trước vật tư (giống, phân bón) và cấn trừ công nợ khi thành viên giao nộp nông sản cuối vụ.

### Bước 4: Quyết toán cuối năm và trích lập các quỹ bắt buộc
  - Xác định thu nhập sau khi bù trừ lỗ (nếu có) và nộp thuế TNDN cho phần thu nhập chịu thuế.
  - Trích lập Quỹ chung không chia (tối thiểu 5% hoặc theo Điều lệ) và các quỹ khác theo Nghị quyết Đại hội thành viên.

### Bước 5: Phân phối thu nhập (chia thặng dư) và kê khai thuế TNCN
  - Chia phần thu nhập còn lại cho thành viên theo hai phần: theo mức độ sử dụng sản phẩm/dịch vụ (ưu tiên khuyến khích giao dịch nội bộ) và theo phần vốn góp.
  - Tính khấu trừ thuế TNCN 5% đối với phần thu nhập chia theo vốn góp (thu nhập từ đầu tư vốn) và kê khai nộp thuế theo quy định.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Nguyên tắc phân phối thu nhập Luật HTX 2023: Thu nhập còn lại sau thuế -> Trích Quỹ chung không chia (tối thiểu 5%) -> Trích các quỹ khác -> Chia cho thành viên (chủ yếu theo mức độ sử dụng sản phẩm, dịch vụ; phần còn lại chia theo vốn góp).
- Thuế TNDN HTX nông nghiệp: Thu nhập từ trồng trọt, chăn nuôi, nuôi trồng thủy sản tại địa bàn có điều kiện KTXH đặc biệt khó khăn được miễn thuế; tại địa bàn khác hưởng thuế suất ưu đãi 10% (hoặc miễn theo chính sách từng thời kỳ) nếu hạch toán tách biệt được.
- Thuế TNCN khi chia lãi vốn góp: Thuế TNCN = Phần thu nhập chia theo vốn góp x 5% (khấu trừ tại nguồn trước khi chi trả cho thành viên).

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Không hạch toán tách bạch doanh thu từ hoạt động nông nghiệp được miễn/ưu đãi thuế với doanh thu thương mại, dẫn đến bị ấn định thuế suất phổ thông 20% cho toàn bộ HTX.
- [!] Chia toàn bộ lợi nhuận cho thành viên theo tỷ lệ vốn góp như công ty cổ phần mà bỏ qua tiêu chí mức độ sử dụng dịch vụ và không trích Quỹ chung không chia.
- [!] Thu mua nông sản của xã viên chỉ viết giấy tay sơ sài, không lập Mẫu 01/TNDN và phiếu chi đầy đủ chữ ký nên bị loại toàn bộ chi phí giá vốn khi quyết toán thuế.

### Checklist đầu ra bắt buộc
- [ ] Sơ đồ hạch toán tách bạch giao dịch nội bộ và giao dịch bên ngoài theo TT24/2017/TT-BTC
- [ ] Bảng phân loại thuế suất GTGT và TNDN cho từng dòng sản phẩm/dịch vụ của HTX
- [ ] Mẫu bảng tính phân phối thu nhập cuối năm (Quỹ chung không chia, theo dịch vụ, theo vốn góp)
- [ ] Checklist chứng từ hợp lệ khi thu mua nông sản và quyết toán thuế HTX hàng năm

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/agr-cooperative-accounting-tax.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\agr-cooperative-accounting-tax` (Windows) hoặc `~/.gemini/config/plugins/agr-cooperative-accounting-tax` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/agr-cooperative-accounting-tax/` vào `.agents/skills/agr-cooperative-accounting-tax` hoặc `.claude/skills/agr-cooperative-accounting-tax`.

### Cấu trúc tệp trong Repository
```text
agr-cooperative-accounting-tax/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/agr-cooperative-accounting-tax/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).

# Soft Icon Design

Skill dạy AI thiết kế một **bộ icon SVG gốc, nét mảnh, bo mềm**: từ vài icon thử đầu tiên đến cả thư viện có trang tra cứu.

*A skill that teaches an AI agent to design an original, soft, thin-stroke SVG icon set, from a small pilot to a full library.* [English below](#english)

![12 icon mẫu vẽ theo quy tắc của skill](docs/preview.png)

## Skill này làm gì

1. **Phân tích phong cách** từ ảnh hoặc mô tả: độ dày nét, độ bo, tỉ lệ, mức chi tiết.
2. **Đặt quy tắc chung**: khung 18 × 18, nét 1.5, đầu và góc nét bo tròn.
3. **Vẽ thử khoảng 12 icon** và cho xem ở nhiều cỡ, trong một menu thật.
4. **Chỉnh theo góp ý**, kèm so sánh trước và sau.
5. **Mở rộng thành thư viện** 100–150 icon, dùng chung khung và chia theo nhóm.
6. **Kiểm tra** bằng script và bằng mắt, rồi xuất SVG, sprite, module JS và trang tra cứu.

Skill hướng dẫn học theo *phong cách* và tự vẽ, không sao chép icon hay font của người khác.

## Cài đặt

Tải repo về rồi chép thư mục `skills/soft-icon-design` vào thư mục skill của bạn. Với Claude Code trên Windows (PowerShell):

```powershell
git clone https://github.com/n3d06/soft-icon-design
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse soft-icon-design\skills\soft-icon-design "$HOME\.claude\skills\"
```

macOS và Linux:

```sh
git clone https://github.com/n3d06/soft-icon-design
mkdir -p ~/.claude/skills
cp -r soft-icon-design/skills/soft-icon-design ~/.claude/skills/
```

Các công cụ AI khác đọc được `SKILL.md` cũng dùng được. Script cần [Node.js](https://nodejs.org), không cần cài thêm gói nào.

## Dùng thử

- "Vẽ cho tôi 12 icon nét mềm cho thanh bên này" (kèm ảnh)
- "Icon mũi tên còn nhọn, bo mềm lại"
- "Làm luôn cả bộ thư viện icon"

## Bên trong

| | |
|---|---|
| [`SKILL.md`](skills/soft-icon-design/SKILL.md) | quy trình và quy tắc |
| [`references/geometry.md`](skills/soft-icon-design/references/geometry.md) | khung dùng chung, công thức bo đầu nhọn, cân chỉnh thị giác |
| [`references/inventory.md`](skills/soft-icon-design/references/inventory.md) | khoảng 130 icon nên có |
| [`scripts/check.mjs`](skills/soft-icon-design/scripts/check.mjs) | tìm icon bị cắt mép, lệch tâm hoặc sai quy tắc |
| [`assets/starter/`](skills/soft-icon-design/assets/starter) | 12 icon mẫu và script build |

```sh
cd skills/soft-icon-design/assets/starter
node build.mjs
node ../../scripts/check.mjs dist/svg
```

## English

The skill walks an agent through reading a style, fixing one set of rules (18 × 18 grid, 1.5 stroke, round caps and joins), drawing a pilot of about 12 icons, adjusting it with you, and growing it into a library of 100 to 150. It includes a geometry guide, an inventory, a dependency-free build script with a searchable gallery, and a checker that finds clipped, off-centre or inconsistent icons.

Copy `skills/soft-icon-design` into your agent's skills folder (`~/.claude/skills/` for Claude Code), then ask for something like "draw 12 soft icons for this sidebar". The scripts need Node.js and nothing else.

It teaches borrowing a *style*, not copying anyone's icons or fonts.

## Giấy phép / License

[MIT](LICENSE)

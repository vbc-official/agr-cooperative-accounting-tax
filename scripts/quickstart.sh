#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="381"
SKILL_SLUG="agr-cooperative-accounting-tax"
REPO_URL="https://github.com/vbc-official/agr-cooperative-accounting-tax.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Quy mô & chế độ kế toán" "Chế độ kế toán đang áp dụng (TT24/2017 hay TT133/2016), phương pháp tính thuế GTGT (khấu trừ hay trực tiếp)."
  printf '  - %s: %s\n' "Dữ liệu giao dịch nội bộ & bên ngoài" "Doanh thu, chi phí từ việc cung ứng dịch vụ/sản phẩm cho thành viên so với khách hàng không phải thành viên."
  printf '  - %s: %s\n' "Chứng từ đầu vào nông sản" "Hóa đơn mua vật tư, bảng kê thu mua nông sản từ thành viên/nông dân (Mẫu 01/TNDN), chứng từ thanh toán."
  printf '  - %s: %s\n' "Điều lệ HTX về phân phối" "Tỷ lệ trích Quỹ chung không chia, Quỹ đầu tư phát triển, tỷ lệ chia theo mức độ sử dụng dịch vụ và theo vốn góp."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Sơ đồ hạch toán tách bạch giao dịch nội bộ và giao dịch bên ngoài theo TT24/2017/TT-BTC"
  printf '%s\n' "2. [ ] Bảng phân loại thuế suất GTGT và TNDN cho từng dòng sản phẩm/dịch vụ của HTX"
  printf '%s\n' "3. [ ] Mẫu bảng tính phân phối thu nhập cuối năm (Quỹ chung không chia, theo dịch vụ, theo vốn góp)"
  printf '%s\n' "4. [ ] Checklist chứng từ hợp lệ khi thu mua nông sản và quyết toán thuế HTX hàng năm"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac

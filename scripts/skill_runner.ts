import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "381",
  "slug": "agr-cooperative-accounting-tax",
  "title": "Hạch toán kế toán, chia thặng dư và kê khai thuế Hợp tác xã",
  "description": "Hướng dẫn tổ chức bộ máy kế toán Hợp tác xã theo Thông tư 24/2017/TT-BTC (hoặc Thông tư 133/2016/TT-BTC), tách bạch doanh thu giao dịch nội bộ với thành viên và giao dịch bên ngoài, áp dụng ưu đãi thuế TNDN/GTGT nông nghiệp và phân phối thu nhập cuối năm.",
  "category": "Nông nghiệp, OCOP, HTX & ESG Xanh",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Quy mô & chế độ kế toán",
      "detail": "Chế độ kế toán đang áp dụng (TT24/2017 hay TT133/2016), phương pháp tính thuế GTGT (khấu trừ hay trực tiếp)."
    },
    {
      "field": "Dữ liệu giao dịch nội bộ & bên ngoài",
      "detail": "Doanh thu, chi phí từ việc cung ứng dịch vụ/sản phẩm cho thành viên so với khách hàng không phải thành viên."
    },
    {
      "field": "Chứng từ đầu vào nông sản",
      "detail": "Hóa đơn mua vật tư, bảng kê thu mua nông sản từ thành viên/nông dân (Mẫu 01/TNDN), chứng từ thanh toán."
    },
    {
      "field": "Điều lệ HTX về phân phối",
      "detail": "Tỷ lệ trích Quỹ chung không chia, Quỹ đầu tư phát triển, tỷ lệ chia theo mức độ sử dụng dịch vụ và theo vốn góp."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Thiết lập hệ thống tài khoản và sổ sách kế toán HTX",
      "actions": [
        "Lựa chọn chế độ kế toán phù hợp (TT24/2017/TT-BTC gọn nhẹ cho HTX nhỏ, hoặc TT133/2016/TT-BTC nếu hoạt động đa ngành) và đăng ký với cơ quan thuế nếu cần.",
        "Mở sổ chi tiết theo dõi riêng vốn góp thành viên, Quỹ chung không chia, giao dịch nội bộ (TK 511/632 chi tiết) và giao dịch bên ngoài."
      ]
    },
    {
      "stepTitle": "Xác định nghĩa vụ thuế GTGT và thuế TNDN đặc thù nông nghiệp",
      "actions": [
        "Phân loại rõ hàng hóa nông sản chưa qua chế biến hoặc chỉ sơ chế thông thường do HTX tự trồng/nuôi bán ra (không chịu thuế GTGT) với hàng mua đi bán lại cho tổ chức/doanh nghiệp (không phải kê khai, tính nộp GTGT ở khâu thương mại theo TT219/2013).",
        "Tách riêng thu nhập từ hoạt động trồng trọt, chăn nuôi, nuôi trồng thủy sản, dịch vụ nông nghiệp trực tiếp (được miễn hoặc ưu đãi thuế TNDN) với thu nhập thương mại khác."
      ]
    },
    {
      "stepTitle": "Hạch toán giao dịch thu mua nông sản từ thành viên và nông dân",
      "actions": [
        "Lập Bảng kê thu mua hàng hóa, dịch vụ mua vào không có hóa đơn (Mẫu 01/TNDN) kèm chứng từ chi tiền hợp lệ khi thu mua nông sản thô của xã viên.",
        "Theo dõi công nợ ứng trước vật tư (giống, phân bón) và cấn trừ công nợ khi thành viên giao nộp nông sản cuối vụ."
      ]
    },
    {
      "stepTitle": "Quyết toán cuối năm và trích lập các quỹ bắt buộc",
      "actions": [
        "Xác định thu nhập sau khi bù trừ lỗ (nếu có) và nộp thuế TNDN cho phần thu nhập chịu thuế.",
        "Trích lập Quỹ chung không chia (tối thiểu 5% hoặc theo Điều lệ) và các quỹ khác theo Nghị quyết Đại hội thành viên."
      ]
    },
    {
      "stepTitle": "Phân phối thu nhập (chia thặng dư) và kê khai thuế TNCN",
      "actions": [
        "Chia phần thu nhập còn lại cho thành viên theo hai phần: theo mức độ sử dụng sản phẩm/dịch vụ (ưu tiên khuyến khích giao dịch nội bộ) và theo phần vốn góp.",
        "Tính khấu trừ thuế TNCN 5% đối với phần thu nhập chia theo vốn góp (thu nhập từ đầu tư vốn) và kê khai nộp thuế theo quy định."
      ]
    }
  ],
  "rules": [
    "Nguyên tắc phân phối thu nhập Luật HTX 2023: Thu nhập còn lại sau thuế -> Trích Quỹ chung không chia (tối thiểu 5%) -> Trích các quỹ khác -> Chia cho thành viên (chủ yếu theo mức độ sử dụng sản phẩm, dịch vụ; phần còn lại chia theo vốn góp).",
    "Thuế TNDN HTX nông nghiệp: Thu nhập từ trồng trọt, chăn nuôi, nuôi trồng thủy sản tại địa bàn có điều kiện KTXH đặc biệt khó khăn được miễn thuế; tại địa bàn khác hưởng thuế suất ưu đãi 10% (hoặc miễn theo chính sách từng thời kỳ) nếu hạch toán tách biệt được.",
    "Thuế TNCN khi chia lãi vốn góp: Thuế TNCN = Phần thu nhập chia theo vốn góp x 5% (khấu trừ tại nguồn trước khi chi trả cho thành viên)."
  ],
  "pitfalls": [
    "Không hạch toán tách bạch doanh thu từ hoạt động nông nghiệp được miễn/ưu đãi thuế với doanh thu thương mại, dẫn đến bị ấn định thuế suất phổ thông 20% cho toàn bộ HTX.",
    "Chia toàn bộ lợi nhuận cho thành viên theo tỷ lệ vốn góp như công ty cổ phần mà bỏ qua tiêu chí mức độ sử dụng dịch vụ và không trích Quỹ chung không chia.",
    "Thu mua nông sản của xã viên chỉ viết giấy tay sơ sài, không lập Mẫu 01/TNDN và phiếu chi đầy đủ chữ ký nên bị loại toàn bộ chi phí giá vốn khi quyết toán thuế."
  ],
  "checklist": [
    "Sơ đồ hạch toán tách bạch giao dịch nội bộ và giao dịch bên ngoài theo TT24/2017/TT-BTC",
    "Bảng phân loại thuế suất GTGT và TNDN cho từng dòng sản phẩm/dịch vụ của HTX",
    "Mẫu bảng tính phân phối thu nhập cuối năm (Quỹ chung không chia, theo dịch vụ, theo vốn góp)",
    "Checklist chứng từ hợp lệ khi thu mua nông sản và quyết toán thuế HTX hàng năm"
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}

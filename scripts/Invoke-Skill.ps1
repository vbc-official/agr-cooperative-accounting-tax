<#
.SYNOPSIS
PowerShell runner for standalone skill repository agr-cooperative-accounting-tax.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/agr-cooperative-accounting-tax'
)

$ErrorActionPreference = 'Stop'
$SkillId = '381'
$SkillSlug = 'agr-cooperative-accounting-tax'
$RepoUrl = 'https://github.com/vbc-official/agr-cooperative-accounting-tax.git'

$RequiredInputs = @(
    @{ Field = 'Quy mô & chế độ kế toán'; Detail = 'Chế độ kế toán đang áp dụng (TT24/2017 hay TT133/2016), phương pháp tính thuế GTGT (khấu trừ hay trực tiếp).' },
    @{ Field = 'Dữ liệu giao dịch nội bộ & bên ngoài'; Detail = 'Doanh thu, chi phí từ việc cung ứng dịch vụ/sản phẩm cho thành viên so với khách hàng không phải thành viên.' },
    @{ Field = 'Chứng từ đầu vào nông sản'; Detail = 'Hóa đơn mua vật tư, bảng kê thu mua nông sản từ thành viên/nông dân (Mẫu 01/TNDN), chứng từ thanh toán.' },
    @{ Field = 'Điều lệ HTX về phân phối'; Detail = 'Tỷ lệ trích Quỹ chung không chia, Quỹ đầu tư phát triển, tỷ lệ chia theo mức độ sử dụng dịch vụ và theo vốn góp.' }
)
$Checklist = @(
    'Sơ đồ hạch toán tách bạch giao dịch nội bộ và giao dịch bên ngoài theo TT24/2017/TT-BTC',
    'Bảng phân loại thuế suất GTGT và TNDN cho từng dòng sản phẩm/dịch vụ của HTX',
    'Mẫu bảng tính phân phối thu nhập cuối năm (Quỹ chung không chia, theo dịch vụ, theo vốn góp)',
    'Checklist chứng từ hợp lệ khi thu mua nông sản và quyết toán thuế HTX hàng năm'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Hạch toán kế toán, chia thặng dư và kê khai thuế Hợp tác xã'
            Category = 'Nông nghiệp, OCOP, HTX & ESG Xanh'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}

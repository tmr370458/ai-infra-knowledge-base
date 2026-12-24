Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$out = Join-Path $root 'docs\public\og-image.png'
$width = 1200
$height = 630

function New-RoundedPath {
    param([float]$X, [float]$Y, [float]$W, [float]$H, [float]$R)
    $path = [System.Drawing.Drawing2D.GraphicsPath]::new()
    $d = $R * 2
    $path.AddArc($X, $Y, $d, $d, 180, 90)
    $path.AddArc($X + $W - $d, $Y, $d, $d, 270, 90)
    $path.AddArc($X + $W - $d, $Y + $H - $d, $d, $d, 0, 90)
    $path.AddArc($X, $Y + $H - $d, $d, $d, 90, 90)
    $path.CloseFigure()
    return $path
}

$bitmap = [System.Drawing.Bitmap]::new($width, $height)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

$rect = [System.Drawing.Rectangle]::new(0, 0, $width, $height)
$background = [System.Drawing.Drawing2D.LinearGradientBrush]::new(
    $rect,
    [System.Drawing.Color]::FromArgb(7, 42, 52),
    [System.Drawing.Color]::FromArgb(12, 108, 128),
    90
)
$graphics.FillRectangle($background, $rect)

$white = [System.Drawing.Color]::White
$accent = [System.Drawing.Color]::FromArgb(45, 212, 191)
$muted = [System.Drawing.Color]::FromArgb(166, 207, 214)

foreach ($spec in @(
    @{ R = 340; A = 30 },
    @{ R = 255; A = 25 },
    @{ R = 170; A = 20 }
)) {
    $pen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb($spec.A, 255, 255, 255), 2)
    $cx = $width - 175
    $cy = [int]($height / 2)
    $r = $spec.R
    $graphics.DrawEllipse($pen, $cx - $r, $cy - $r, $r * 2, $r * 2)
    $pen.Dispose()
}

$dotBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(28, 255, 255, 255))
for ($x = 760; $x -lt $width; $x += 38) {
    for ($y = 42; $y -lt $height; $y += 38) {
        $graphics.FillEllipse($dotBrush, $x - 1, $y - 1, 2, 2)
    }
}
$dotBrush.Dispose()

$bold = 'Microsoft YaHei'
$labelFont = [System.Drawing.Font]::new($bold, 22, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$titleFont = [System.Drawing.Font]::new($bold, 86, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$subtitleFont = [System.Drawing.Font]::new($bold, 44, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$bodyFont = [System.Drawing.Font]::new($bold, 27, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$chipFont = [System.Drawing.Font]::new($bold, 23, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$urlFont = [System.Drawing.Font]::new($bold, 21, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)

$labelPath = New-RoundedPath 76 68 174 46 23
$labelBrush = [System.Drawing.SolidBrush]::new($accent)
$graphics.FillPath($labelBrush, $labelPath)
$darkBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(7, 42, 52))
$graphics.DrawString('AI INFRA', $labelFont, $darkBrush, 96, 78)

$textBrush = [System.Drawing.SolidBrush]::new($white)
$accentBrush = [System.Drawing.SolidBrush]::new($accent)
$mutedBrush = [System.Drawing.SolidBrush]::new($muted)
$graphics.DrawString('AI Infra 知识库', $titleFont, $textBrush, 76, 146)
$graphics.DrawString('从数量级估算到系统设计', $subtitleFont, $accentBrush, 78, 270)
$graphics.DrawString('模型负载 · 芯片系统 · 推理优化 · 分布式训练', $bodyFont, $mutedBrush, 78, 350)

$chips = @('12 章 · 100 节', '918 幅图示 / 表格 / 公式', '本地全文搜索')
$x = 78.0
$positions = @()
foreach ($chip in $chips) {
    $size = $graphics.MeasureString($chip, $chipFont)
    $chipWidth = [float]($size.Width + 42)
    $chipPath = New-RoundedPath $x 454 $chipWidth 52 26
    $chipBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(38, 255, 255, 255))
    $graphics.FillPath($chipBrush, $chipPath)
    $positions += @{ X = $x; Text = $chip }
    $x += $chipWidth + 14
    $chipBrush.Dispose()
    $chipPath.Dispose()
}
foreach ($position in $positions) {
    $graphics.DrawString($position.Text, $chipFont, $textBrush, [float]($position.X + 21), 466)
}

$linePen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(46, 255, 255, 255), 1)
$graphics.DrawLine($linePen, 78, 566, $width - 78, 566)
$graphics.DrawString(
    'tmr370458.github.io/ai-infra-knowledge-base',
    $urlFont,
    $mutedBrush,
    78,
    582
)

$outDir = Split-Path -Parent $out
New-Item -ItemType Directory -Force -Path $outDir | Out-Null
$bitmap.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)

$linePen.Dispose()
$textBrush.Dispose()
$accentBrush.Dispose()
$mutedBrush.Dispose()
$darkBrush.Dispose()
$labelBrush.Dispose()
$labelPath.Dispose()
$labelFont.Dispose()
$titleFont.Dispose()
$subtitleFont.Dispose()
$bodyFont.Dispose()
$chipFont.Dispose()
$urlFont.Dispose()
$background.Dispose()
$graphics.Dispose()
$bitmap.Dispose()

Write-Output "written $out"

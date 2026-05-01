
try {
    $word = New-Object -ComObject Word.Application
    $word.Visible = $false
    $doc = $word.Documents.Add()
    $selection = $word.Selection

    # Styling Helper
    function Add-Heading($text, $level) {
        $selection.Style = "Heading $level"
        $selection.TypeText($text)
        $selection.TypeParagraph()
    }

    function Add-Text($text, $bold=$false) {
        $selection.Style = "Normal"
        if ($bold) { $selection.Font.Bold = 1 }
        $selection.TypeText($text)
        if ($bold) { $selection.Font.Bold = 0 }
        $selection.TypeParagraph()
    }

    # Header
    $selection.ParagraphFormat.Alignment = 1 # Center
    Add-Heading "Astro Sahasra - BRD" 1
    Add-Heading "Business & Functional Requirements Document" 2
    $selection.ParagraphFormat.Alignment = 0 # Left

    Add-Text "Version: 1.0.0"
    Add-Text "Status: Final"
    Add-Text "Author: Antigravity AI"
    $selection.TypeParagraph()

    # Section 1
    Add-Heading "1. Business Requirements Document (BRD)" 2
    Add-Heading "1.1 Project Overview" 3
    Add-Text "Astro Sahasra is a premium Vedic Astrology platform designed to provide clarity and spiritual guidance through modern digital interfaces."
    
    Add-Heading "1.2 Objectives" 3
    Add-Text "- Modernize Vedic Astrology"
    Add-Text "- Conversion focused interaction"
    Add-Text "- Bilingual Accessibility (Tamil/English)"

    # Section 2
    Add-Heading "2. Functional Requirements Document (FRD)" 2
    Add-Heading "2.1 UI/UX Specifications" 3
    Add-Text "The website follows the Antigravity Premium design system:"
    Add-Text "- Visuals: Dark Mode (Midnight #0A0C14)"
    Add-Text "- Glassmorphism: Background blur 15px"
    
    Add-Heading "2.2 Core Modules" 3
    Add-Text "- 3D Earth Engine (Three.js)"
    Add-Text "- Guidance Timeline (GSAP)"
    Add-Text "- Dynamic Booking & Payment Flow"

    $path = "c:\Antigravity\Website\Astro Sahasra - BRD.docx"
    $doc.SaveAs([ref]$path)
    $doc.Close()
    $word.Quit()
    Write-Host "SUCCESS: Word document created at $path"
} catch {
    Write-Error "Failed to create Word document: $_"
    exit 1
}

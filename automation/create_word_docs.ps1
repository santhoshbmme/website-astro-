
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

    function Add-Text($text, $bold = $false) {
        $selection.Style = "Normal"
        if ($bold) { $selection.Font.Bold = 1 }
        $selection.TypeText($text)
        if ($bold) { $selection.Font.Bold = 0 }
        $selection.TypeParagraph()
    }

    # Header
    $selection.ParagraphFormat.Alignment = 1 # Center
    Add-Heading "Astro Sahasra - Project Documentation" 1
    Add-Heading "The Definitive 'Zero to One' Guide" 2
    $selection.ParagraphFormat.Alignment = 0 # Left

    Add-Text "Version: 1.2.0 Stable"
    Add-Text "Last Updated: March 8, 2026"
    $selection.TypeParagraph()

    # Section 1: Vision
    Add-Heading "1. Project Vision" 2
    Add-Text "Astro Sahasra is a digital cosmic bridge designed to provide clarity through Vedic wisdom. The project prioritizes elegance, spiritual depth, and high-performance interactivity."
    Add-Text "Key Pillars:"
    Add-Text "- Premium Aesthetic (Glassmorphism & Cinematic Motion)"
    Add-Text "- Global Access (Bilingual English/Tamil)"

    # Section 2: Technical Stack
    Add-Heading "2. Technical Stack" 2
    Add-Text "Built as a high-performance modern web application without framework overhead."
    Add-Text "- Logic: Vanilla Javascript (ES6+)"
    Add-Text "- Styling: CSS3 with Variables & Flex/Grid"
    Add-Text "- Animation: GSAP 3.12 + ScrollTrigger"
    Add-Text "- Visuals: Three.js for 3D Earth Engine"

    # Section 3: Core Architecture
    Add-Heading "3. Core Architecture" 2
    Add-Heading "3.1 Styling System" 3
    Add-Text "Uses a centralized CSS variable system in style.css for consistency."
    Add-Heading "3.2 GSAP & Animations" 3
    Add-Text "GreenSock managed animations including scroll-pinned storytelling (Zylex pattern) in the Uncertainties section."
    Add-Heading "3.3 3D Earth Engine" 3
    Add-Text "Real-time interactive rendering using Three.js with custom texture and bump mapping."

    # Section 4: Maintenance
    Add-Heading "4. Maintenance & Updates" 2
    Add-Text "Content management via HTML snippets (Blogs) and structural updates via the services-wrapper in index.html."

    # Section 5: AI Integration
    Add-Heading "5. AI Collaboration & Workspace" 2
    Add-Text "Persistent AI access is handled through MCP (Model Context Protocol). Users can grant access via local configuration of the google-drive MCP server."

    $path = "c:\Antigravity\Website\Astro Sahasra - Project Documentation.docx"
    $doc.SaveAs([ref]$path)
    $doc.Close()
    $word.Quit()
    Write-Host "SUCCESS: Documentation Word file created at $path"
}
catch {
    Write-Error "Failed to create Documentation file: $_"
    exit 1
}

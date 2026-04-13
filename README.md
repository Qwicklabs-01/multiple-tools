# ToolBox Pro - Multi-Tool Website Documentation

This project is a high-performance, mobile-responsive multi-tool website built with vanilla HTML, CSS, and JavaScript.

## 🚀 Getting Started

1.  Clone or download the repository.
2.  Open `index.html` in any web browser.
3.  No installation or backend server is required (unless using file-based features that require a local server like `live-server`).

## 🛠 Project Structure

- `index.html`: Main landing page with the tool explorer.
- `/assets/css/`: Global styles and design system.
- `/assets/js/core.js`: Handles theme switching, header/footer injection, and search.
- `/tools/`: Individual HTML files for each tool.

## ➕ How to Add a New Tool

To reach the goal of 1000 tools, follow this standardized template:

### 1. Create the HTML File
Create a new file in the `/tools/` directory (e.g., `word-counter.html`). Use the following boilerplate:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Tool Name | ToolBox Pro</title>
    <link rel="stylesheet" href="../assets/css/main.css">
    <link rel="stylesheet" href="../assets/css/tools.css">
</head>
<body>
    <header></header> <!-- Auto-injected -->
    <main class="tool-container">
        <div class="container">
            <div class="tool-layout">
                <div class="tool-main">
                    <div class="tool-main-card">
                        <div class="tool-header">
                            <h1>Tool Name</h1>
                            <p>Short description of what it does.</p>
                        </div>
                        <!-- Tool Interface Here -->
                    </div>
                </div>
                <div class="tool-sidebar">AdSense Vertical Unit</div>
            </div>
        </div>
    </main>
    <footer></footer> <!-- Auto-injected -->
    <script src="../assets/js/core.js"></script>
    <script>
        // Tool Logic Here
    </script>
</body>
</html>
```

### 2. Register the Tool
Update the `tools-list.js` (if implemented) or manually add a card to `index.html` in the `tools-grid` section:

```html
<a href="tools/your-new-tool.html" class="tool-card">
    <div class="tool-icon"><i class="fas fa-icon-name"></i></div>
    <h3>Tool Name</h3>
    <p>Brief description for the card.</p>
</a>
```

## 📈 SEO & AdSense Guidelines

- **SEO**: Ensure each tool has a unique `<title>` and `<meta name="description">`. Include at least 500 words of content in the `.tool-seo-content` section of each page.
- **AdSense**: Placeholders are included in the sidebar and footer. For optimal revenue, place another display ad between the Tool Interface and the SEO Content.
- **Mobile Friendly**: Always test new tools using Chrome DevTools (Responsive view). Avoid fixed widths; use percentages or `flex/grid`.

## 🔒 Security

Since this is a client-side only site, sensitive processing happens and stays in the user's browser. Do not add logic that sends input data to external untrusted APIs.

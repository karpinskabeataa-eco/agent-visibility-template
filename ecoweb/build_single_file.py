import re

with open('ecoweb/index.html', 'r') as f:
    html = f.read()

with open('ecoweb/styles.css', 'r') as f:
    css = f.read()

with open('ecoweb/script.js', 'r') as f:
    js = f.read()

# Replace <link rel="stylesheet" href="styles.css">
html = re.sub(r'<link rel="stylesheet" href="styles\.css">', f'<style>\n{css}\n</style>', html)

# Replace <script src="script.js"></script>
html = re.sub(r'<script src="script\.js"></script>', f'<script>\n{js}\n</script>', html)

with open('ecoweb/wordpress-ready.html', 'w') as f:
    f.write(html)

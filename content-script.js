const style = document.createElement("style")
style.textContent = `iframe[src*="youtube"] { display: none !important; }`
document.head.appendChild(style)

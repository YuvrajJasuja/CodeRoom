document.addEventListener("DOMContentLoaded", () => {
  const blocks = document.querySelectorAll("pre > code.mermaid");
  blocks.forEach((code) => {
    const diagram = document.createElement("div");
    diagram.className = "mermaid";
    diagram.textContent = code.textContent;
    code.parentElement.replaceWith(diagram);
  });

  if (window.mermaid) {
    window.mermaid.initialize({ startOnLoad: true, securityLevel: "strict" });
  }
});

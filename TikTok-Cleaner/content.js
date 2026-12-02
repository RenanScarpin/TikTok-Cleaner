const selector = "div.css-1r8oxhk-5b89d02d--DivModalContainer.e1mtsrs50";

function removeModal(root) {
    if (root.nodeType !== Node.ELEMENT_NODE) return;

    if (root.matches(selector)) {
        root.remove();
        return;
    }

    root.querySelectorAll(selector).forEach(element => {
        element.remove();
    });
}

// Remove any existing modal
removeModal(document.documentElement);

// Watch for dynamically created modals
const observer = new MutationObserver(mutations => {
    for (const mutation of mutations) {
        if (mutation.type === "attributes") {
            removeModal(mutation.target);
        } else {
            for (const node of mutation.addedNodes) {
                removeModal(node);
            }
        }
    }
});

observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class"]
});
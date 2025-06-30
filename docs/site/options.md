---
template: options.html
---

<script>

const variables = [
    '--md-default-bg-color', 
    '--md-default-fg-color',
    '--md-default-fg-color--light',
    '--md-default-fg-color--lightest'
];

let colorScheme = 'default';

const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'data-md-color-scheme') {
            colorScheme = mutation.target.getAttribute('data-md-color-scheme');
            console.log('color scheme changed', colorScheme);
        }
    });
});

observer.observe(document.body, { 
    attributes: true,
    attributeFilter: ['data-md-color-scheme']
});

function syncCSSVariables() {
    const iframe = document.getElementById('options-frame');
    console.log('syncing css variables', iframe); 

    const iframeDoc = iframe.contentWindow.document;
    const iframeRoot = iframeDoc.documentElement;
    
    const targetElement = document.querySelector(`[data-md-color-scheme="${colorScheme}"]`);
    const parentStyles = getComputedStyle(targetElement);
        
    console.log('parent styles', parentStyles);

    variables.forEach(varName => {
        const value = parentStyles.getPropertyValue(varName);
        if (value.trim()) {
            console.log('setting', varName, value);
            iframeRoot.style.setProperty(varName, value.trim());
        }
    });

    // add our custom styling
    addCustomCSS(iframe);
}


function addCustomCSS(iframe) {
    const iframeDoc = iframe.contentWindow.document;

    const cssLink = iframeDoc.createElement('link');
    cssLink.id = "clan-css";
    cssLink.rel = "stylesheet";
    cssLink.type = "text/css";
    cssLink.href = "/static/options.css";

    iframeDoc.head.appendChild(cssLink); 
}

function onIFrameLoad() {
    const iframe = document.getElementById('options-frame');

    // initial sync of css variables
    syncCSSVariables(iframe);

    // listen for theme changes
    const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const lightModeQuery = window.matchMedia('(prefers-color-scheme: light)');
    
    darkModeQuery.addEventListener('change', syncCSSVariables);
    lightModeQuery.addEventListener('change', syncCSSVariables);

    
}

</script>

<iframe id="options-frame" src="/options-page/" onload="onIFrameLoad()" height="1000" width="100%"></iframe>

[asciinema-player](static/asciinema-player)
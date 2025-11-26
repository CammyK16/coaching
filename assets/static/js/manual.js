// ---------------------------------------
// Custom On Location Change Function
// https://stackoverflow.com/questions/6390341/how-to-detect-if-url-has-changed-after-hash-in-javascript
// ---------------------------------------

(() => {
    let oldPushState = history.pushState;
    history.pushState = function pushState() {
        let ret = oldPushState.apply(this, arguments);
        window.dispatchEvent(new Event('pushstate'));
        window.dispatchEvent(new Event('locationchange'));
        return ret;
    };

    let oldReplaceState = history.replaceState;
    history.replaceState = function replaceState() {
        let ret = oldReplaceState.apply(this, arguments);
        window.dispatchEvent(new Event('replacestate'));
        window.dispatchEvent(new Event('locationchange'));
        return ret;
    };

    window.addEventListener('popstate', () => {
        window.dispatchEvent(new Event('locationchange'));
    });
})();


// ---------------------------------------
// Global Functions (runs on every page)
// ---------------------------------------

// Load functions onto window if elements that require them are present on page
window.addEventListener("load", checkForElements);
window.addEventListener("locationchange", checkForElements);
window.addEventListener("htmx:afterSwap", function(evt) {
    collapseNavbar();
    detectNewPageLoad();
});

function checkForElements() {
    // Load Navbar functions
    collapseNavbar()
    window.addEventListener("resize", collapseNavbar);

    // Load sidebar functions
    setTimeout(() => {
        try {
            resizeSidebar();
            window.addEventListener("resize", resizeSidebar);
        } catch (error) {
            console.log("Sidebar doesn't exist on this page!");
        }
    
        // Load mosaic functions
        cards = document.getElementsByClassName("mosaic_cards");
        if (cards.length != 0) {
            Array.from(cards).forEach(element => {
                offHoverCard(element);
            });
    
            window.addEventListener("resize", updateHoverCardHeight);
            document.addEventListener('htmx:afterRequest', function(evt) {
                updateHoverCardHeight()
            });
    
        } else {
            console.log("Mosaic doesn't exist on this page!");
        }
    
        if (document.getElementById("slidingButtons") !== null) {
            slidingTabs();
            window.addEventListener("resize", slidingTabs);
            leftButton = document.getElementById("leftButton")
            leftButton.addEventListener("click", scrollLeft)
            rightButton = document.getElementById("rightButton")
            rightButton.addEventListener("click", scrollRight)
        }

        // Update tab styling to show which tab is selected
        tabs = document.getElementsByClassName("orgTab");
        Array.from(tabs).forEach(element => {
            element.style = "none";
            element.children[0].disabled = false;
            element.children[1].style = "none";
        });

        let urlString = new URL(window.location.href);
        let tabFromQueryString = urlString.searchParams.get('tab');

        if (tabFromQueryString === null) {
            tabFromQueryString = "overview";
        }

        let selectedTab = document.getElementsByName(tabFromQueryString)[0];
        selectedTab.parentElement.style.backgroundColor = "#f3e4e2";
        selectedTab.parentElement.style.color = "#4b6c52";
        selectedTab.parentElement.style.fontWeight = "bold";
        selectedTab.parentElement.children[1].style.textShadow = "0px 0px 0px #00000000";
        selectedTab.disabled = true;
    
        // Add HTMX event listener
        document.body.addEventListener("htmx:afterSwap", function(evt) {
            collapseNavbar();
            detectNewPageLoad();
        });
        detectNewPageLoad();
        collapseNavbar()
    
    }, 50);
    
}

// Enable scrollbar on page content if content is large enough
function checkIfScrollbarIsNeeded(ele) {
    if (ele.children[0].offsetHeight > window.offsetHeight - 76) {
        ele.style.overflowY = "scroll";
    }
}

// ------------------
// Sidebar Functions
// ------------------

// Writes to sidebar element to control state of the sidebar
function toggleSidebar() {
    sidebar = document.getElementById("sidebar");
    if (sidebar.dataset.collapsed === "0") {
        sidebar.dataset.collapsed = "1";
    } else {
        sidebar.dataset.collapsed = "0";
    }
    resizeSidebar();
}


// Sidebar "state machine"
function resizeSidebar() {
    sidebar = document.getElementById("sidebar");
    collapse = document.getElementById("sidebar_collapsable");
    collapse_text = document.getElementById("collapse_text");
    dark = document.getElementById("sidebar-dark-effect");

    if (sidebar === null || collapse === null || collapse_text === null || dark === null) {
        window.removeEventListener("resize", resizeSidebar)
        return 1
    }

    // If Mobile
    if (window.innerWidth <= 768) {
        if (sidebar.dataset.collapsed === "0") {
            showSidebar(sidebar);
            hideFilters(collapse, collapse_text);
            darkDisable(dark);
        } else {
            showSidebar(sidebar);
            showFilters(collapse, collapse_text);
            darkDisable(dark);
        }
    // If Small Desktop or Landscape Mobile
    } else if ((window.innerWidth > 768 && window.innerWidth <= 1200)) {
        if (sidebar.dataset.collapsed === "0") {
            showFilters(collapse, collapse_text);
            hideSidebar(sidebar);
            darkDisable(dark);
        } else {
            showFilters(collapse, collapse_text);
            showSidebar(sidebar);
            darkEnable(dark);
        }
    // If Desktop
    } else {
        showSidebar(sidebar);
        showFilters(collapse, collapse_text);
        darkDisable(dark);
    }
}

// Readable sidebar state helper functions 

function darkDisable(dark) {
    dark.style.width = "0px";
    dark.style.display = "none";
    dark.style.opacity = "0";
}

function darkEnable(dark) {
    dark.style.width = "3000px";
    dark.style.display = "block";
    dark.style.opacity = "0.2";
}

function showFilters(collapse, collapse_text) {
    collapse.parentElement.style.height = collapse.offsetHeight.toString() + "px";
    collapse.style.top = "0px";
    collapse_text.innerHTML = "Close";
}

function hideFilters(collapse, collapse_text) {
    collapse.parentElement.style.height = "0px";
    collapse.style.top = "-" + (sidebar.offsetHeight - 76).toString() + "px";
    collapse_text.innerHTML = "Filters";
}

function showSidebar(sidebar) {
    sidebar.style.left = "0px";
}

function hideSidebar(sidebar) {
    sidebar.style.left = "-350px";
}


// ---------------------------------------
// Navbar functions
// ---------------------------------------

function collapseNavbar() {
    navElements = document.getElementsByClassName("longNavBar")[0]
    navMenu = document.getElementsByClassName("dropdown")[0]
    if (navElements.scrollWidth + 250 >= window.innerWidth) {
        navElements.style.visibility = "hidden"
        navMenu.style.visibility = "visible"
    } else {
        navElements.style.visibility = "visible"
        navMenu.style.visibility = "hidden"
    }
}


function detectNewPageLoad() {

    if (document.getElementById("slidingButtons") !== null) {
        window.addEventListener("resize", slidingTabs);
        leftButton = document.getElementById("leftButton")
        leftButton.addEventListener("click", scrollLeft)
        rightButton = document.getElementById("rightButton")
        rightButton.addEventListener("click", scrollRight)
    } 

}
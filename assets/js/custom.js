// The theme's custom-header.html partial loads this file on every page.

// After a search, the theme scrolls to the first match for the search words, even when the URL links to a #section.
// Go to the section instead. Relearn 9.6.0 fixes this, so remove this code when the theme is updated to that version
// or later.
// See https://github.com/TugboatQA/docs/issues/532.
document.addEventListener("DOMContentLoaded", function() {
  // theme.js defines this as a global function and calls it on page load and when the browser history changes.
  var themeScrollToPositions = window.scrollToPositions;
  if (typeof themeScrollToPositions !== "function") {
    return;
  }

  function getLinkedSection() {
    try {
      return document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    } catch (e) {
      // The #section isn't valid URL encoding.
      return null;
    }
  }

  window.scrollToPositions = function() {
    themeScrollToPositions();

    // The theme saves the scroll position in the browser history. If there's one for this page, the reader reloaded
    // the page or used the Back or Forward button, and the theme returns to that position.
    var state = window.history.state;
    if (state && typeof state === "object" && "contentScrollTop" in state) {
      return;
    }

    var section = getLinkedSection();
    if (section) {
      section.scrollIntoView();
    }
  };
});

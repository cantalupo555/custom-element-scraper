# Custom Element Scraper - Firefox Extension

This extension extracts the HTML element with the specific class "main-info flex flex-1 flex-col gap-8" from the current page and copies the HTML to the clipboard when clicking the button in the popup.

## How to Install and Test

1. **Load the Extension in Firefox (Developer Mode):**
   - Open Firefox and type `about:debugging` in the address bar.
   - Click on "This Firefox" in the sidebar menu.
   - Click on "Load Temporary Add-on".
   - Select the `manifest.json` file in the `custom-element-scraper` folder.
   - The extension will be loaded and appear in the Firefox toolbar.

2. **Test the Extension:**
   - Go to a web page that contains an element with the exact class: `class="main-info flex flex-1 flex-col gap-8"`.
     - Test page example: Create a simple local HTML or use a test site with this structure (e.g., add via devtools on any site).
   - Click the extension icon in the toolbar to open the popup.
   - Click the "Extract and Copy HTML" button.
   - Check if the status shows "HTML copied to clipboard!".
   - Paste the content into a text editor (Ctrl+V) to confirm the HTML was copied correctly.
   - If the element does not exist, it should show an error message.

3. **Required Permissions:**
   - `activeTab`: To inject the script into the current tab.
   - `clipboardWrite`: To copy the HTML to the clipboard.

## File Structure

- `manifest.json`: Extension configuration.
- `content.js`: Script injected into the page to extract the element.
- `popup.html` and `popup.js`: Popup interface with the button.
- `icon.svg`: Extension icon.

## Packaging for Distribution

1. Zip the `custom-element-scraper` folder into a ZIP file (including all files).
2. For permanent installation, use the Firefox Add-ons Developer Hub or submit for review on Mozilla Add-ons.

## Notes

- The extension works on any site (`<all_urls>`).
- If the element is not found, an error message is displayed in the popup.
- For developers: Reload the extension in `about:debugging` after file changes.

If you need adjustments, edit the files and reload.

## Planned Features
- Allow users to define which HTML element to extract by specifying a custom class or selector (to be implemented in future updates).
/**
 * Chrome Browser Agent
 *
 * Browser automation toolkit for Chrome extensions using CDP (Chrome DevTools Protocol).
 * Powers AI agents that interact with web pages.
 *
 * @example
 * // In your Chrome extension's service worker:
 * import { cdpHelper, executeTool, TOOL_DEFINITIONS } from '@anthropic/chrome-browser-agent';
 *
 * // Take a screenshot
 * const screenshot = await cdpHelper.takeScreenshot(tabId);
 *
 * // Execute a tool
 * const result = await executeTool('click', { ref: 'ref_1' }, { tabId });
 */

// =============================================================================
// CDP Helper - Core browser automation via Chrome DevTools Protocol
// =============================================================================
export { cdpHelper, CDPHelper } from './modules/cdp-helper.js';

// =============================================================================
// Tool Handlers - Individual tool implementations
// =============================================================================
export { executeTool, executeToolHandler } from './tool-handlers/index.js';
export * from './tool-handlers/computer-core.js';
export * from './tool-handlers/navigation-core.js';
export * from './tool-handlers/read-page-core.js';
export * from './tool-handlers/form-core.js';
export * from './tool-handlers/utility-core.js';

// =============================================================================
// Tool Definitions - Schema for LLM tool calling
// =============================================================================
export { TOOL_DEFINITIONS, CLAUDE_ONLY_TOOLS } from './tools/definitions.js';

// =============================================================================
// Managers - Tab, debugger, logging management
// =============================================================================
export * from './managers/tab-manager.js';
export * from './managers/debugger-manager.js';
export * from './managers/logging-manager.js';
export * from './managers/indicator-manager.js';

// =============================================================================
// Utilities
// =============================================================================
export * from './modules/screenshot-context.js';
export * from './modules/key-definitions.js';
export * from './modules/mac-commands.js';

// =============================================================================
// Content Scripts (for reference - these need to be injected separately)
// =============================================================================
// Note: Content scripts can't be imported directly into service workers.
// Copy these to your extension and include in manifest.json:
// - src/content/accessibility-tree.js
// - src/content/content.js
// - src/content/agent-visual-indicator.js

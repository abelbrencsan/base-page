/**
 * Page
 * This class is designed to handle scripts related to a page.
 * 
 * @import { App } from "./app.js"
 * @author Abel Brencsan
 * @license MIT License
 */
class Page {

	/**
	 * The configurations for the page.
	 * 
	 * @typedef {Object} PageOptions
	 */

	/**
	 * The application the page belongs to.
	 * 
	 * @type {App}
	 */
	app;

	/**
	 * Creates a page.
	 * 
	 * @param {App} app - The application the page belongs to.
	 * @param {PageOptions} options - The configurations for the page.
	 * @returns {Page}
	 */
	constructor(app, options = {}) {
		this.app = app;
	}

	/**
	 * Event handler that is triggered when the breakpoint has changed.
	 * 
	 * @param {MediaQueryListEvent} event - The event to be handled.
	 * @returns {void}
	 */
	onBreakpointChange(event) {}
}

export { Page };
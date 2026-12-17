/**
 * Dialog
 * This class is designed to handle pop-up windows for displaying various types of content, including images, HTML, YouTube videos, iframes, AJAX content, and general dialog messages.
 * 
 * @author Abel Brencsan
 * @license MIT License
 */
class Dialog extends EventTarget {

	/**
	 * The type of the dialog.
	 * 
	 * @type {string}
	 */
	type;

	/**
	 * The source of the dialog to be loaded.
	 * 
	 * @type {string}
	 */
	source;

	/**
	 * An array trigger elements that open the dialog on click.
	 * 
	 * @type {HTMLElement[]}
	 */
	triggers = [];

	/**
	 * The alternate text description added to the image.
	 * 
	 * @type {string}
	 */
	description = "";

	/**
	 * Indicates whether the dialog is cancellable.
	 * 
	 * @type {boolean}
	 */
	isCancellable = true;

	/**
	 * Indicates whether the dialog is closeable.
	 * 
	 * @type {boolean}
	 */
	isCloseable = true;

	/**
	 * Indicates whether the dialog can be opened.
	 * 
	 * @type {boolean}
	 */
	isEnabled = true;

	/**
	 * Custom classes to be added to the dialog.
	 * 
	 * @type {string[]}
	 */
	customClasses = [];

	/**
	 * The class that is added to the dialog.
	 * 
	 * @type {string}
	 */
	dialogClass = "dialog";

	/**
	 * The class that is added to the trigger.
	 * 
	 * @type {string}
	 */
	triggerClass = "dialog-trigger";

	/**
	 * The class that is added to the dialog when its type is image.
	 * 
	 * @type {string}
	 */
	dialogImageClass = "dialog--image";

	/**
	 * The class that is added to the dialog when its type is video.
	 * 
	 * @type {string}
	 */
	dialogVideoClass = "dialog--video";

	/**
	 * The class that is added to the dialog when its type is YouTube.
	 * 
	 * @type {string}
	 */
	dialogYouTubeClass = "dialog--youtube";

	/**
	 * The class that is added to the YouTube dialog when the video is a Short.
	 * 
	 * @type {string}
	 */
	dialogYouTubeShortClass = "dialog--youtube--short";

	/**
	 * The class that is added to the dialog when its type is iframe.
	 * 
	 * @type {string}
	 */
	dialogIframeClass = "dialog--iframe";

	/**
	 * The class that is added to the dialog when its type is ajax.
	 * 
	 * @type {string}
	 */
	dialogAjaxClass = "dialog--ajax";

	/**
	 * The class that is added to the close form.
	 * 
	 * @type {string}
	 */
	closeFormClass = "dialog-close-form";

	/**
	 * The class that is added to the dialog after it is opened.
	 * 
	 * @type {string}
	 */
	isOpenedClass = "is-opened";

	/**
	 * The class that is added to the trigger while the dialog is loading.
	 * 
	 * @type {string}
	 */
	isDialogLoadingClass = "is-dialog-loading";

	/**
	 * The class that is added to the dialog if it is closeable.
	 * 
	 * @type {string}
	 */
	isCloseableClass = "is-closeable";

	/**
	 * The HTML content that is appended to the close button.
	 * 
	 * @type {string}
	 */
	closeButtonHTML = "";

	/**
	 * The label that is added to the close button.
	 * 
	 * @type {string|null}
	 */
	closeButtonLabel = "Close";

	/**
	 * Callback function that is called after the dialog has been initialized.
	 * 
	 * @type {function(Dialog):void|null}
	 */
	initCallback = null;

	/**
	 * Callback function that is called before the dialog has been opened.
	 * 
	 * @type {function(Dialog):void|null}
	 */
	beforeOpenCallback = null;

	/**
	 * Callback function that is called after the dialog has been opened.
	 * 
	 * @type {function(Dialog):void|null}
	 */
	openCallback = null;

	/**
	 * Callback function that is called after the dialog has been shown.
	 * 
	 * @type {function(Dialog):void|null}
	 */
	showCallback = null;

	/**
	 * Callback function that is called after the dialog has been closed.
	 * 
	 * @type {function(Dialog):void|null}
	 */
	closeCallback = null;

	/**
	 * Callback function that is called after the dialog has been cancelled.
	 * 
	 * @type {function(Dialog):void|null}
	 */
	cancelCallback = null;

	/**
	 * Represents the dialog element.
	 * 
	 * @type {HTMLDialogElement|null}
	 */
	dialog = null;

	/**
	 * Represents the form element used to manually close the dialog.
	 * 
	 * @type {HTMLFormElement|null}
	 */
	closeForm = null;

	/**
	 * Indicates whether the dialog is open.
	 * 
	 * @type {boolean} `true` if the dialog is open; otherwise, `false`.
	 */
	get isOpened() {
		return this == Dialog.activeInstance;
	}

	/**
	 * Available dialog types.
	 * 
	 * @type {string[]}
	 */
	static types = ["image", "video", "youtube", "iframe", "ajax", "dialog"];

	/**
	 * The currently opened dialog instance.
	 * 
	 * @type {Dialog|null}
	 */
	static activeInstance = null;

	/**
	 * Creates a dialog.
	 * 
	 * @param {Object} options
	 * @param {string} options.type - The type of the dialog.
	 * @param {string} options.source - The source of the dialog that is loaded.
	 * @param {HTMLElement[]} options.triggers - An array trigger elements that open the dialog on click.
	 * @param {string} options.description - The alternate text description added to the image.
	 * @param {boolean} options.isCancellable - Indicates whether the dialog is cancellable.
	 * @param {boolean} options.isCloseable - Indicates whether the dialog is closeable.
	 * @param {boolean} options.isEnabled - Indicates whether the dialog can be opened.
	 * @param {string[]} options.customClasses - Custom classes to be added to the dialog.
	 * @param {string} options.dialogClass - The class that is added to the dialog.
	 * @param {string} options.triggerClass - The class that is added to the trigger.
	 * @param {string} options.dialogImageClass - The class that is added to the dialog when its type is image.
	 * @param {string} options.dialogVideoClass - The class that is added to the dialog when its type is video.
	 * @param {string} options.dialogYouTubeClass - The class that is added to the dialog when its type is YouTube.
	 * @param {string} options.dialogYouTubeShortClass - The class that is added to the YouTube dialog when the video is a Short.
	 * @param {string} options.dialogIframeClass - The class that is added to the dialog when its type is iframe.
	 * @param {string} options.dialogAjaxClass - The class that is added to the dialog when its type is ajax.
	 * @param {string} options.closeFormClass - The class that is added to the close form.
	 * @param {string} options.isOpenedClass - The class that is added to the dialog after it is opened.
	 * @param {string} options.isDialogLoadingClass - The class that is added to the trigger while the dialog is loading.
	 * @param {string} options.isCloseableClass - The class that is added to the dialog if it is closeable.
	 * @param {string} options.closeButtonHTML - The HTML content that is appended to the close button.
	 * @param {string|null} options.closeButtonLabel - The label that is added to the close button.
	 * @param {function(Dialog):void|null} options.initCallback - Callback function that is called after the dialog has been initialized.
	 * @param {function(Dialog):void|null} options.beforeOpenCallback - Callback function that is called before the dialog has been opened.
	 * @param {function(Dialog):void|null} options.openCallback - Callback function that is called after the dialog has been opened.
	 * @param {function(Dialog):void|null} options.showCallback - Callback function that is called after the dialog has been shown.
	 * @param {function(Dialog):void|null} options.closeCallback - Callback function that is called after the dialog has been closed.
	 * @param {function(Dialog):void|null} options.cancelCallback - Callback function that is called after the dialog has been cancelled.
	 * @returns {Dialog}
	 */
	constructor(options) {
		super();

		// Test required options
		if (typeof options.type !== "string") {
			throw "Dialog \"type\" option must be a string";
		}
		if (typeof options.source !== "string") {
			throw "Dialog \"source\" option must be a string";
		}
		if (!Dialog.types.includes(options.type)) {
			throw "Dialog type is not supported";
		}

		// Set fields from options
		if (typeof(options) == "object") {
			Object.entries(options).forEach(([key, value]) => {
				this[key] = value;
			});
		}

		// Initialize the dialog
		this.handleEvent = (event) => this.#handleEvents(event);
		this.triggers.forEach((trigger) => {
			trigger.classList.add(this.triggerClass);
			trigger.addEventListener("click", this);
		});
		if (typeof(this.initCallback) == "function") this.initCallback(this);
	}

	/**
	 * Opens the dialog.
	 * 
	 * @returns {void}
	 */
	open() {
		if (this == Dialog.activeInstance) return;
		if (typeof(this.beforeOpenCallback) == "function") this.beforeOpenCallback(this);
		if (!this.isEnabled) return;
		Dialog.closeActiveInstance();
		Dialog.activeInstance = this;
		this.triggers.forEach((trigger) => {
			trigger.classList.add(this.isDialogLoadingClass);
		});
		switch(this.type) {
			case "image":
				this.#openImage();
				break;
			case "video":
				this.#openVideo();
				break;
			case "youtube":
				this.#openYouTube();
				break;
			case "iframe":
				this.#openIframe();
				break;
			case "ajax":
				this.#openAjax();
				break;
			default:
				this.#openDialog();
				break;
		}
		this.dispatchEvent(new CustomEvent("open"));
		if (typeof(this.openCallback) == "function") this.openCallback(this);
	}

	/**
	 * Closes the dialog.
	 * 
	 * @returns {void}
	 */
	close() {
		if (!this.dialog) return;
		this.dialog.close();

	}

	/**
	 * Adds the specified element as a trigger.
	 * 
	 * @param {HTMLElement} elem - The trigger element.
	 * @returns {void}
	 */
	addTrigger(elem) {
		elem.classList.add(this.triggerClass);
		elem.addEventListener("click", this);
		this.triggers.push(elem);
	}

	/**
	 * Opens the dialog when the type is set to image.
	 * 
	 * @returns {void}
	 */
	#openImage() {
		if (!this.dialog) {
			let image = document.createElement("img");
			image.src = this.source;
			image.alt = this.description;
			image.onload = () => {
				image.setAttribute("width", image.width);
				image.setAttribute("height", image.height);
				this.dialog = document.createElement("dialog");
				this.dialog.classList.add(this.dialogClass);
				this.dialog.classList.add(this.dialogImageClass);
				this.dialog.appendChild(image);
				document.body.appendChild(this.dialog);
				this.#addDialogEvents();
				this.#show();
			};
			image.onerror = () => {
				this.#hasOpenError();
			};
		} else {
			this.#show();
		}
	}

	/**
	 * Opens the dialog when the type is set to video.
	 * 
	 * @returns {void}
	 */
	#openVideo() {
		if (!this.dialog) {
			let video = document.createElement("video");
			video.src = this.source;
			video.controls = true;
			video.onloadedmetadata = () => {
				video.setAttribute("width", video.videoWidth);
				video.setAttribute("height", video.videoHeight);
				this.dialog = document.createElement("dialog");
				this.dialog.classList.add(this.dialogClass);
				this.dialog.classList.add(this.dialogVideoClass);
				this.dialog.appendChild(video);
				document.body.appendChild(this.dialog);
				this.#addDialogEvents();
				video.play();
				this.#show();
			};
			video.onerror = () => {
				this.#hasOpenError();
			};
		} else {
			let video = this.dialog.firstElementChild;
			if (video instanceof HTMLVideoElement) video.play();
			this.#show();
		}
	}

	/**
	 * Opens the dialog when the type is set to YouTube.
	 * 
	 * @returns {void}
	 */
	#openYouTube() {
		if (!this.dialog) {
			let embedUrl = this.#getYouTubeEmbedUrl(this.source);
			if (embedUrl) {
				let iframe = document.createElement("iframe");
				iframe.src = embedUrl;
				iframe.setAttribute("allow", "autoplay");
				iframe.setAttribute("frameborder", "0");
				iframe.setAttribute("allowfullscreen", "");
				iframe.setAttribute("width", "1600");
				iframe.setAttribute("height", "900");
				this.dialog = document.createElement("dialog");
				this.dialog.classList.add(this.dialogClass);
				this.dialog.classList.add(this.dialogYouTubeClass);
				if (this.source.includes("/shorts/")) {
					this.dialog.classList.add(this.dialogYouTubeShortClass);
				}
				this.dialog.appendChild(iframe);
				document.body.appendChild(this.dialog);
				this.#addDialogEvents();
				this.#show();
			} else {
				this.#hasOpenError();
			}
		} else {
			this.#playYouTubeVideo();
			this.#show();
		}
	}

	/**
	 * Opens the dialog when the type is set to iframe.
	 * 
	 * @returns {void}
	 */
	#openIframe() {
		if (!this.dialog) {
			let iframe = document.createElement("iframe");
			iframe.src = this.source;
			iframe.setAttribute("frameborder", "0");
			this.dialog = document.createElement("dialog");
			this.dialog.classList.add(this.dialogClass);
			this.dialog.classList.add(this.dialogIframeClass);
			this.dialog.appendChild(iframe);
			document.body.appendChild(this.dialog);
			this.#addDialogEvents();
			this.#show();
		} else {
			this.#show();
		}
	}

	/**
	 * Opens the dialog when the type is set to ajax.
	 * 
	 * @returns {void}
	 */
	#openAjax() {
		let request = new Request(this.source, {
			headers: {
				"X-Requested-With": "XMLHttpRequest"
			}
		});
		fetch(request)
			.then((response) => {
				if (response.status === 200) {
					return response.text();
				} else {
					this.#hasOpenError();
				}
			})
			.then((html) => {
				if (!this.dialog) {
					this.dialog = document.createElement("dialog");
					this.dialog.classList.add(this.dialogClass);
					this.dialog.classList.add(this.dialogAjaxClass);
					this.dialog.innerHTML = html;
					document.body.appendChild(this.dialog);
					this.#addDialogEvents();
				} else {
					this.dialog.innerHTML = html;
					this.dialog.appendChild(this.closeForm);
				}
				this.#show();
			})
			.catch(() => {
				this.#hasOpenError();
			});
	}

	/**
	 * Opens the dialog when the type is set to dialog.
	 * 
	 * @returns {void}
	 */
	#openDialog() {
		if (!this.dialog) {
			this.dialog = document.querySelector(this.source);
			if (this.dialog) {
				this.dialog.classList.add(this.dialogClass);
				this.#addDialogEvents();
				this.#show();
			} else {
				this.#hasOpenError();
			}
		} else {
			this.#show();
		}
	}

	/**
	 * Displays the dialog as a modal.
	 * 
	 * @returns {void}
	 */
	#show() {
		if (!this.dialog) return;
		if (!this.closeForm && this.isCloseable) {
			this.#createCloseForm();
			this.dialog.classList.add(this.isCloseableClass);
		}
		this.triggers.forEach((trigger) => {
			trigger.classList.remove(this.isDialogLoadingClass);
		});
		this.#addCustomClasses();
		if (this == Dialog.activeInstance) {
			this.dialog.showModal();
			this.dispatchEvent(new CustomEvent("show"));
			if (typeof(this.showCallback) == "function") this.showCallback(this);
		}
	}

	/**
	 * Executes after the dialog has been opened successfully.
	 * 
	 * @returns {void}
	 */
	#isOpened() {
		if (!this.dialog) return;
		this.dialog.classList.add(this.isOpenedClass);
	}

	/**
	 * Executes after the dialog could not been loaded.
	 * 
	 * @returns {void}
	 */
	#hasOpenError() {
		this.triggers.forEach((trigger) => {
			trigger.classList.remove(this.isDialogLoadingClass);
		});
		throw "Dialog could not be opened.";
	}

	/**
	 * Executes after the dialog has been closed.
	 * 
	 * @returns {void}
	 */
	#isClosed() {
		if (!this.dialog) return;
		this.dialog.classList.remove(this.isOpenedClass);
		this.#removeCustomClasses();
		Dialog.activeInstance = null;
		switch(this.type) {
			case "image":
				this.#isImageClosed();
				break;
			case "video":
				this.#isVideoClosed();
				break;
			case "youtube":
				this.#isYouTubeClosed();
				break;
			case "iframe":
				this.#isIframeClosed();
				break;
			case "ajax":
				this.#isAjaxClosed();
				break;
			default:
				this.#isDialogClosed();
				break;
		}
		this.dispatchEvent(new CustomEvent("close"));
		if (typeof(this.closeCallback) == "function") this.closeCallback(this);
	}

	/**
	 * Executes after the dialog has been cancelled.
	 * 
	 * @returns {void}
	 */
	#isCancelled() {
		this.dispatchEvent(new CustomEvent("cancel"));
		if (typeof(this.cancelCallback) == "function") this.cancelCallback(this);
	}

	/**
	 * Executes after the dialog with the image type has been closed.
	 * 
	 * @returns {void}
	 */
	#isImageClosed() {}

	/**
	 * Executes after the dialog with the video type has been closed.
	 * 
	 * @returns {void}
	 */
	#isVideoClosed() {
		if (!this.dialog) return;
		const video = this.dialog.firstElementChild;
		if (video instanceof HTMLVideoElement) video.pause();
	}

	/**
	 * Executes after the dialog with the YouTube type has been closed.
	 * 
	 * @returns {void}
	 */
	#isYouTubeClosed() {
		this.#pauseYouTubeVideo();
	}

	/**
	 * Executes after the dialog with the iframe type has been closed.
	 * 
	 * @returns {void}
	 */
	#isIframeClosed() {}

	/**
	 * Executes after the dialog with the ajax type has been closed.
	 * 
	 * @returns {void}
	 */
	#isAjaxClosed() {}

	/**
	 * Executes after the dialog with the dialog type has been closed.
	 * 
	 * @returns {void}
	 */
	#isDialogClosed() {}

	/**
	 * Retrieves the YouTube embed URL and whether the video is a Short from the specified URL.
	 * 
	 * @param {string} url - The URL of the YouTube video.
	 * @returns {string|null} The YouTube embed URL.
	 */
	#getYouTubeEmbedUrl(url) {
		const host = "https://www.youtube.com/embed/";
		const params = "?enablejsapi=1&autoplay=1";
		const regex = /(youtube\.com)\/(watch\?v=([\w-]+)|shorts\/([\w-]+))/;
		const matches = url.match(regex);
		if (matches[1] == 'youtube.com') {
			if (matches[3]) {
				return host + matches[3] + params;
			} else if (matches[4]) {
				return host + matches[4] + params;
			}
		}
	}

	/**
	 * Sends a command to the YouTube JS API to play the video.
	 * 
	 * @returns {void}
	 */
	#playYouTubeVideo() {
		if (!this.dialog) return;
		const iframe = this.dialog.firstElementChild;
		if (iframe instanceof HTMLIFrameElement) {
			iframe.contentWindow.postMessage(Dialog.#youTubePlayCommand, "*");
		}
	}

	/**
	 * Sends a command to the YouTube JS API to pause the video.
	 * 
	 * @returns {void}
	 */
	#pauseYouTubeVideo() {
		if (!this.dialog) return;
		const iframe = this.dialog.firstElementChild;
		if (iframe instanceof HTMLIFrameElement) {
			iframe.contentWindow.postMessage(Dialog.#youTubePauseCommand, "*");
		}
	}

	/**
	 * Creates the close form and appends it to the end of the dialog.
	 * 
	 * @returns {void}
	 */
	#createCloseForm() {
		if (!this.dialog) return;
		let closeButton = document.createElement("button");
		closeButton.innerHTML = this.closeButtonHTML;
		if (this.closeButtonLabel) {
			closeButton.setAttribute("aria-label", this.closeButtonLabel);
			closeButton.setAttribute("title", this.closeButtonLabel);
		}
		this.closeForm = document.createElement("form");
		this.closeForm.setAttribute("method", "dialog");
		this.closeForm.classList.add(this.closeFormClass);
		this.closeForm.appendChild(closeButton);
		this.dialog.appendChild(this.closeForm);
	}

	/**
	 * Adds custom classes to the dialog element.
	 * 
	 * @returns {void}
	 */
	#addCustomClasses() {
		if (!this.dialog) return;
		this.dialog.classList.add(...this.customClasses);
	}

	/**
	 * Adds custom classes from the dialog element.
	 * 
	 * @returns {void}
	 */
	#removeCustomClasses() {
		if (!this.dialog) return;
		this.dialog.classList.remove(...this.customClasses);
	}

	/**
	 * Adds event listeners related to the dialog element.
	 * 
	 * @returns {void}
	 */
	#addDialogEvents() {
		if (!this.dialog) return;
		this.dialog.addEventListener("cancel", this);
		this.dialog.addEventListener("close", this);
		this.dialog.addEventListener("animationend", this);
	}

	/**
	 * Handles events.
	 * 
	 * @param {Event} event - The event to be handled.
	 * @returns {void}
	 */
	#handleEvents(event) {
		switch (event.type) {
			case "click":
				this.triggers.forEach((trigger) => {
					if (trigger.contains(event.target)) {
						event.preventDefault();
						this.open();
					}
				});
				break;
			case "cancel":
				if (this.dialog && event.target == this.dialog) {
					if (!this.isCancellable) {
						event.preventDefault();
					} else {
						this.#isCancelled();
					}
				}
				break;
			case "close":
				if (this.dialog && event.target == this.dialog) {
					this.#isClosed();
				}
				break;
			case "animationend":
				if (this.dialog && event.target == this.dialog && this.dialog.open) {
					this.#isOpened();
				}
				break;
		}
	}

	/**
	 * Closes the currently opened dialog instance.
	 * 
	 * @returns {void}
	 */
	static closeActiveInstance() {
		const activeInstance = Dialog.activeInstance;
		if (activeInstance && activeInstance.dialog && activeInstance.dialog.open) {
			activeInstance.close();
		}
	}

	/**
	 * Parse classes from the attribute of the specified element.
	 * 
	 * @param {HTMLElement} elem - The element from which to parse classes.
	 * @param {string} attribute - The name of the attribute that contains the classes as a string.
	 * @returns {string[]} The parsed classes.
	 */
	static parseCustomClasses(elem, attribute) {
		let customclassesStr = elem.getAttribute(attribute);
		return customclassesStr ? customclassesStr.split(" ") : [];
	}

	/**
	 * Command to be invoked in the YouTube iframe to play a video.
	 * 
	 * @returns {string}
	 */
	static get #youTubePlayCommand() {
		return JSON.stringify({
			"event": "command",
			"func": "playVideo",
			"args": ""
		});
	}

	/**
	 * Command to be invoked in the YouTube iframe to pause a video.
	 * 
	 * @returns {string}
	 */
	static get #youTubePauseCommand() {
		return JSON.stringify({
			"event": "command",
			"func": "pauseVideo",
			"args": ""
		});
	}
};

export { Dialog };
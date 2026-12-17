/**
 * AI chat
 * This class is designed to manage the AI chat frontend and to maintain the agentic loop.
 * 
 * @author Abel Brencsan
 * @license MIT License
 */
class AiChat {

	/**
	 * The wrapper element that contains the AI chat.
	 * 
	 * @type {HTMLElement}
	 */
	wrapper;

	/**
	 * The form element that contains the prompt and the submit button.
	 * 
	 * @type {HTMLFormElement}
	 */
	form;

	/**
	 * The textarea that contains the prompt to be sent to the AI API.
	 * 
	 * @type {HTMLTextAreaElement}
	 */
	prompt;

	/**
	 * The trigger that sends the prompt to AI API.
	 * 
	 * @type {HTMLButtonElement}
	 */
	sendTrigger;

	/**
	 * The unordered list that contains the rendered messages.
	 * 
	 * @type {HTMLUListElement}
	 */
	messageList;

	/**
	 * The function called to create the HTML element from a message.
	 * 
	 * @type {function(AiChat,AiChatMessage):HTMLElement}
	 */
	createMessageElement;

	/**
	 * The function called to retrieve the answer from the AI API.
	 * 
	 * @type {function(AiChat,AiChatMessage):Promise<string>}
	 */
	getAnswer;

	/**
	 * The element that contains the error message when an answer cannot be fetched from the AI API and the AI chat is stopped.
	 * 
	 * @type {HTMLElement|null}
	 */
	errorIndicator = null;

	/**
	 * The class added to the wrapper element while the AI chat is pending.
	 * 
	 * @type {string}
	 */
	isPendingClass = "is-pending";

	/**
	 * The class added to the wrapper element when an error occurred in the AI chat.
	 * 
	 * @type {string}
	 */
	hasErrorClass = "has-error";

	/**
	 * Callback function that is called after the AI chat has been initialized.
	 * 
	 * @type {(function(AiChat):void)|null}
	 */
	initCallback = null;

	/**
	 * Callback function that is called after a message has been sent to the AI API.
	 * 
	 * @type {(function(AiChat,AiChatMessage):void)|null}
	 */
	sendCallback = null;

	/**
	 * Callback function that is called after a message has been appended to the rendered messages.
	 * 
	 * @type {(function(AiChat,HTMLElement,AiChatMessage):void)|null}
	 */
	appendMessageCallback = null;

	/**
	 * Callback function that is called after the AI API has answered.
	 * 
	 * @type {(function(AiChat,AiChatMessage):void)|null}
	 */
	answerCallback = null;

	/**
	 * Callback function that is called if the AI API could not answer due to an error.
	 * 
	 * @type {(function(AiChat,Error):void)|null}
	 */
	answerErrorCallback = null;

	/**
	 * Callback function that is called after message sending has been disabled.
	 * 
	 * @type {(function(AiChat):void)|null}
	 */
	sendingDisabledCallback = null;

	/**
	 * Callback function that is called after message sending has been enabled.
	 * 
	 * @type {(function(AiChat):void)|null}
	 */
	sendingEnabledCallback = null;

	/**
	 * An array of of AI chat messages to be sent to the AI API.
	 * 
	 * @type {AiChatMessage[]}
	 */
	#messages = [];

	/**
	 * An array of of AI chat messages to be sent to the AI API.
	 * 
	 * @type {AiChatMessage[]}
	 */
	get messages() {
		return this.#messages;
	}

	/**
	 * Creates an AI chat.
	 * 
	 * @param {Object} options
	 * @param {HTMLElement} options.wrapper - The wrapper element that contains the AI chat.
	 * @param {HTMLFormElement} options.form - The form element that contains the prompt and the submit button.
	 * @param {HTMLTextAreaElement} options.prompt - The textarea that contains the prompt to be sent to the AI API.
	 * @param {HTMLButtonElement} options.sendTrigger - The trigger that sends the prompt to AI API.
	 * @param {HTMLUListElement} options.messageList - The unordered list that contains the rendered messages.
	 * @param {function(AiChat,AiChatMessage):HTMLElement} options.createMessageElement - The function called to create the HTML element from a message.
	 * @param {function(AiChat,AiChatMessage):Promise<string>} options.getAnswer - The function called to retrieve the answer from the AI API.
	 * @param {HTMLElement|null} options.errorIndicator - The element that contains the error message when an answer cannot be fetched from the AI API and the AI chat is stopped.
	 * @param {string} options.isPendingClass - The class added to the wrapper element while the AI chat is pending.
	 * @param {string} options.hasErrorClass - The class added to the wrapper element when an error occurred in the AI chat.
	 * @param {(function(AiChat):void)|null} options.initCallback - Callback function that is called after the AI chat has been initialized.
	 * @param {(function(AiChat,AiChatMessage):void)|null} options.sendCallback - Callback function that is called after a message has been sent to the AI API.
	 * @param {(function(AiChat,HTMLElement,AiChatMessage):void)|null} options.appendMessageCallback - Callback function that is called after a message has been appended to the rendered messages.
	 * @param {(function(AiChat,AiChatMessage):void)|null} options.answerCallback - Callback function that is called after the AI API has answered.
	 * @param {(function(AiChat,Error):void)|null} options.answerErrorCallback - Callback function that is called if the AI API could not answer due to an error.
	 * @param {(function(AiChat):void)|null} options.sendingDisabledCallback - Callback function that is called after message sending has been disabled.
	 * @param {(function(AiChat):void)|null} options.sendingEnabledCallback - Callback function that is called after message sending has been enabled.
	 * @returns {AiChat}
	 */
	constructor(options) {

		// Test required options
		if (!(options.wrapper instanceof HTMLElement)) {
			throw "AI chat \"wrapper\" must be an `HTMLElement`";
		}
		if (!(options.form instanceof HTMLFormElement)) {
			throw "AI chat \"form\" must be an `HTMLFormElement`";
		}
		if (!(options.prompt instanceof HTMLTextAreaElement)) {
			throw "AI chat \"prompt\" must be an `HTMLTextAreaElement`";
		}
		if (!(options.sendTrigger instanceof HTMLButtonElement)) {
			throw "AI chat \"sendTrigger\" must be an `HTMLButtonElement`";
		}
		if (!(options.messageList instanceof HTMLUListElement)) {
			throw "AI chat \"messageList\" must be an `HTMLUListElement`";
		}
		if (!(options.createMessageElement instanceof Function)) {
			throw "AI chat \"createMessageElement\" must be a `Function`";
		}
		if (!(options.getAnswer instanceof Function)) {
			throw "AI chat \"getAnswer\" must be a `Function`";
		}

		// Set fields from options
		if (typeof(options) == "object") {
			Object.entries(options).forEach(([key, value]) => {
				this[key] = value;
			});
		}

		// Initialize the AI chat
		this.handleEvent = (event) => this.#handleEvents(event);
		this.#addEvents();
		if (typeof(this.initCallback) == "function") this.initCallback(this);
	}

	/**
	 * Sends the prompt to the AI API.
	 * 
	 * @param {string} prompt - The prompt to be sent.
	 * @returns {void}
	 */
	send(prompt) {
		if (!prompt) return;
		const message = new AiChatMessage({
			role: AiChatRole.User,
			content: prompt
		});
		this.#setPendingStatus();
		this.#addMessage(message);
		this.#sendMessage(message);
		if (typeof(this.sendCallback) == "function") this.sendCallback(this, message);
	}

	/**
	 * Displays the specified error message in thr AI chat.
	 * 
	 * @param {string} errorMessage - The error message to be displayed.
	 * @returns {void}
	 */
	displayError(errorMessage) {
		this.#disableSending();
		this.wrapper.classList.add(this.hasErrorClass);
		if (this.errorIndicator) {
			this.errorIndicator.innerText = errorMessage;
		}
	}

	/**
	 * Resets the displayed error in the AI chat.
	 * 
	 * @returns {void}
	 */
	resetError() {
		this.#enableSending();
		this.wrapper.classList.remove(this.hasErrorClass);
		if (this.errorIndicator) {
			this.errorIndicator.innerText = "";
		}
	}

	/**
	 * Sends the typed prompt to the AI API.
	 * 
	 * @returns {void}
	 */
	#sendTypedPrompt() {
		const prompt = this.prompt.value;
		if (prompt) {
			this.send(prompt);
		} else {
			this.prompt.focus();
		}
	}

	/**
	 * Adds the specified message to the AI chat.
	 * 
	 * @param {AiChatMessage} message - The message to be added.
	 * @returns {void}
	 */
	#addMessage(message) {
		this.#appendMessage(message);
		this.#messages.push(message);
	}

	/**
	 * Appends the specified message to the rendered messages.
	 * 
	 * @param {AiChatMessage} message - The message to be appended.
	 * @returns {void}
	 */
	#appendMessage(message) {
		const listItem = document.createElement("li");
		const messageElem = this.createMessageElement(this, message);
		listItem.append(messageElem);
		this.messageList.append(listItem);
		if (typeof(this.appendMessageCallback) == "function") this.appendMessageCallback(this, messageElem, message);
	}

	/**
	 * Sends the specified message to the AI API.
	 * 
	 * @param {AiChatMessage} userMessage - The message to be sent.
	 * @returns {Promise<void>}
	 */
	async #sendMessage(userMessage) {
		try {
			const content = await this.getAnswer(this, userMessage);
			const assistantMessage = new AiChatMessage({
				role: AiChatRole.Assistant,
				content: content
			});
			this.#addMessage(assistantMessage);
			this.#removePendingStatus();
			if (typeof(this.answerCallback) == "function") this.answerCallback(this, assistantMessage);
		} catch (error) {
			this.#removePendingStatus();
			this.displayError(error.message);
			if (typeof(this.answerErrorCallback) == "function") this.answerErrorCallback(this, error);
		}
	}

	/**
	 * Sets the AI chat to pending status.
	 * 
	 * @returns {void}
	 */
	#setPendingStatus() {
		this.prompt.value = "";
		this.wrapper.classList.add(this.isPendingClass);
		this.#disableSending();
	}

	/**
	 * Removes the pending status from the AI chat.
	 * 
	 * @returns {void}
	 */
	#removePendingStatus() {
		this.wrapper.classList.remove(this.isPendingClass);
		this.#enableSending();
	}

	/**
	 * Disables sending message to the AI API.
	 * 
	 * @returns {void}
	 */
	#disableSending() {
		this.form.setAttribute("disabled", "disabled");
		this.prompt.setAttribute("disabled", "disabled");
		this.sendTrigger.setAttribute("disabled", "disabled");
		if (typeof(this.sendingDisabledCallback) == "function") this.sendingDisabledCallback(this);
	}

	/**
	 * Enables sending message to the AI API.
	 * 
	 * @returns {void}
	 */
	#enableSending() {
		this.form.removeAttribute("disabled");
		this.prompt.removeAttribute("disabled");
		this.sendTrigger.removeAttribute("disabled");
		if (typeof(this.sendingEnabledCallback) == "function") this.sendingEnabledCallback(this);
	}

	/**
	 * Adds event listeners related to the AI chat.
	 * 
	 * @returns {void}
	 */
	#addEvents() {
		this.form.addEventListener("submit", this);
	}

	/**
	 * Handles events.
	 * 
	 * @param {Event} event - The event to be handled.
	 * @returns {void}
	 */
	#handleEvents(event) {
		switch (event.type) {
			case "submit":
				event.preventDefault();
				this.#sendTypedPrompt();
				break;
		}
	}
}

/**
 * AI chat message
 * This class represents a message within an AI chat.
 * 
 * @author Abel Brencsan
 * @license MIT License
 */
class AiChatMessage {

	/**
	 * The role of the message.
	 * 
	 * @type {AiChatRole}
	 */
	role;

	/**
	 * The content of the message.
	 * 
	 * @type {string}
	 */
	content;

	/**
	 * Creates an AI chat message.
	 * 
	 * @param {Object} options
	 * @param {AiChatRole} options.role - The role of the message.
	 * @param {string} options.content - The content of the message.
	 * @returns {AiChatMessage}
	 */
	constructor(options) {

		// Test required options
		if (!(options.role instanceof AiChatRole)) {
			throw "AI chat message \"role\" must be an `AiChatRole`";
		}
		if (typeof options.content !== "string") {
			throw "AI chat message \"content\" must be a string";
		}

		// Set fields from options
		if (typeof(options) == "object") {
			Object.entries(options).forEach(([key, value]) => {
				this[key] = value;
			});
		}
	}
}

/**
 * AI chat role
 * This class represents the available AI chat roles.
 * 
 * @author Abel Brencsan
 * @license MIT License
 */
class AiChatRole {

	/**
	 * The name of the AI chat role.
	 * 
	 * @type {string}
	 */
	name;

	/**
	 * Creates a new color instance.
	 * 
	 * @param {string} name - The name of the AI chat role.
	 * @throws {RangeError} Thrown when an invalid AI chat role is provided.
	 */
	constructor(name) {
		if (!AiChatRole.choices.includes(name)) {
			throw new RangeError("The AI chat role is not an available choice.");
		}
		this.name = name;
	}

	/**
	 * The available AI chat role choices.
	 * 
	 * @type {string[]}
	 */
	static choices = ["user", "assistant"];

	/**
	 * User AI chat role.
	 * 
	 * @type {AiChatRole}
	 */
	static User = new AiChatRole("user");

	/**
	 * Assistant AI chat role.
	 * 
	 * @type {AiChatRole}
	 */
	static Assistant = new AiChatRole("assistant");
}

export { AiChat, AiChatMessage, AiChatRole };
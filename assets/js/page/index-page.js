import { AiChat } from "../ai-chat.js";
import { Autocomplete } from "../autocomplete.js";
import { Chart } from "../chart.js";
import { FinanceCalculator } from "../finance-calculator.js";
import { Glider } from "../glider.js";
import { Page } from "../page.js";

/**
 * Index Page
 * This class is designed to handle scripts related to index page.
 * 
 * @import { AiChatMessage } from "../ai-chat.js"
 * @import { App } from "../app.js"
 * @author Abel Brencsan
 * @license MIT License
 */
class IndexPage extends Page {

	/**
	 * The configurations for the page.
	 * 
	 * @typedef {Object} IndexPageOptions
	 */

	/**
	 * AI chat.
	 * 
	 * @type {AiChat|null}
	 */
	aiChat = null;

	/**
	 * Home slider.
	 * 
	 * @type {Glider|null}
	 */
	homeSlider = null;

	/**
	 * Finance calculator.
	 * 
	 * @type {FinanceCalculator|null}
	 */
	financeCalculator = null;

	/**
	 * Autocomplete for the search bar.
	 * 
	 * @type {Autocomplete}
	 */
	searchAutocomplete = new Autocomplete({
		input: document.getElementById("query"),
		id: "query-autcomplete",
		getSuggestions: (term, callback) => {
			const choices = ["Austria", "Belgium", "Bulgaria", "Croatia", "Cyprus", "Czech Republic", "Denmark", "Estonia", "Finland", "France", "Germany", "Greece", "Hungary", "Ireland", "Italy", "Latvia", "Lithuania", "Luxembourg", "Malta", "Netherlands", "Poland", "Portugal", "Romania", "Slovakia", "Slovenia", "Spain", "Sweden"];
			let suggestions = [];
			term = term.toLowerCase();
			choices.forEach((choice) => {
				if (~choice.toLowerCase().indexOf(term)) {
					suggestions.push(choice);
				}
			});
			callback(suggestions);
		},
		renderItem: (suggestion, term) => suggestion,
		renderInputValue: (suggestion) => suggestion
	});

	/**
	 * Sample gauge pie chart.
	 * 
	 * @type {Chart}
	 */
	sampleGaugePieChart = new Chart({
		type: "pie",
		wrapper: document.getElementById("sample-gauge-pie-chart-plot"),
		isGauge: true,
		isDonut: true,
		datasets: [
			[60, 50, 35, 18, 33],
			[75, 55, 32, 15, 45],
			[70, 40, 30, 25, 40]
		]
	});

	/**
	 * Sample pie chart.
	 * 
	 * @type {Chart}
	 */
	samplePieChart = new Chart({
		type: "pie",
		wrapper: document.getElementById("sample-pie-chart-plot"),
		isDonut: true,
		datasets: [
			[60, 50, 35, 18, 33, 33, 33],
			[75, 55, 32, 15, 45],
			[70, 40, 30, 25, 40]
		]
	});

	/**
	 * Sample line chart.
	 * 
	 * @type {Chart}
	 */
	sampleLineChart = new Chart({
		type: "line",
		wrapper: document.getElementById("sample-line-chart-plot"),
		datasets: [
			[60, 50, 35, 18, 33],
			[75, 55, 32, 15, 45],
			[70, 40, 30, 25, 40]
		],
		updateCallback: (chart) => {
			this.#updateChartLabels(chart);
		}
	});

	/**
	 * Sample bar chart.
	 * 
	 * @type {Chart}
	 */
	sampleBarChart = new Chart({
		type: "bar",
		wrapper: document.getElementById("sample-bar-chart-plot"),
		datasets: [
			[60, 50, 35, 18, 33],
			[98, 55, 32, 15, 45],
			[70, 40, 30, 25, 40]
		],
		updateCallback: (chart) => {
			this.#updateChartLabels(chart);
		}
	});

	/**
	 * Creates an index page.
	 * 
	 * @param {App} app - The application the page belongs to.
	 * @param {IndexPageOptions} options - The configurations for the page.
	 * @returns {Page}
	 */  
	constructor(app, options = {}) {
		super(app, options);
		this.#initAiChat();
		this.#initHomeSlider();
		this.#initFinanceCalculator();
	}

	/**
	 * Initializes the AI chat.
	 * 
	 * @returns {void}
	 */
	#initAiChat() {
		const elem = document.querySelector("[data-ai-chat]");
		if (elem) {
			this.aiChat = new AiChat({
				wrapper: elem,
				form: elem.querySelector("[data-ai-chat-form]"),
				sendTrigger: elem.querySelector("[data-ai-chat-send-trigger]"),
				prompt: elem.querySelector("[data-ai-chat-prompt]"),
				messageList: elem.querySelector("[data-ai-chat-message-list]"),
				errorIndicator: elem.querySelector("[data-ai-chat-error-indicator]"),
				createMessageElement: (aiChat, message) => {
					return this.#createElementAiChatMessage(message);
				},
				getAnswer: async (aiChat, message) => {
					await new Promise(resolve => setTimeout(resolve, 2000));
					try {
						const request = new Request("http://127.0.0.1:8000/ai-chat-response.json");
						const response = await fetch(request);
						if (response.status !== 200) {
							throw new Error(`${response.status} HTTP error`);
						} else {
							const data = await response.json();
							const content = data.content.find((item) => {
								return (item.type == "text");
							});
							return content.text;
						}
					} catch (error) {
						throw error;
					}
				},
				appendMessageCallback: (aiChat, messageElem) => {
					messageElem.scrollIntoView({
						behavior: "smooth",
						block: "center"
					});
				},
				sendingDisabledCallback: (aiChat) => {
					const toolElems = aiChat.wrapper.querySelectorAll("[data-ai-chat-tool]");
					toolElems.forEach((toolElem) => {
						toolElem.setAttribute("disabled", "disabled");
					});
				},
				sendingEnabledCallback: (aiChat) => {
					const toolElems = aiChat.wrapper.querySelectorAll("[data-ai-chat-tool]");
					toolElems.forEach((toolElem) => {
						toolElem.removeAttribute("disabled");
					});
				}
			});
		}
	}

	/**
	 * Creates an HTML element from the specified AI chat message.
	 * 
	 * @param {AiChatMessage} message - The AI chat message to create the HTML element from.
	 * @returns {HTMLElement}
	 */
	#createElementAiChatMessage(message) {
		const elem = document.createElement("div");
		const currentTime = this.#getCurrentTime();
		const monogram = message.role.name == "user" ? "You" : "AI";
		const role = message.role.name == "user" ? "You" : "Assistant";
		elem.classList.add("ai-chat-message");
		elem.setAttribute("data-ai-chat-message-role", message.role.name);
		elem.innerHTML = `
			<div class="ai-chat-message-avatar">${monogram}</div>
			<div class="ai-chat-message-role">${role}</div>
			<time>${currentTime}</time>
			<div class="ai-chat-message-content">
				<p>${message.content}</p>
			</div>
		`;
		return elem;
	}

	/**
	 * Retrieves the current time in hh:mm format.
	 * 
	 * @returns {string}
	 */
	#getCurrentTime() {
		return new Date().toLocaleTimeString("en-US", {
			hour12: false,
			hour: "2-digit",
			minute: "2-digit"
		});
	}

	/**
	 * Initializes the home slider.
	 * 
	 * @returns {void}
	 */
	#initHomeSlider() {
		const elem = document.querySelector("[data-home-slider]");
		if (elem) {
			this.mainSlider = new Glider({
				wrapper: elem,
				viewport: elem.querySelector("[data-home-slider-viewport]"),
				prevTrigger: elem.querySelector("[data-home-slider-prev-trigger]"),
				nextTrigger: elem.querySelector("[data-home-slider-next-trigger]"),
				items: Array.from(elem.querySelectorAll("[data-home-slider-list-item]")),
				autoplay: 5000,
				autoplayTrigger: elem.querySelector("[data-home-slider-autoplay-trigger]"),
				stopAutoplayCallback: function() {
					if (!this.autoplayTrigger) return;
					const icon = this.autoplayTrigger.querySelector("svg.icon use");
					if (icon) icon.setAttribute("xlink:href", "#icon-play");
				},
				startAutoplayCallback: function() {
					if (!this.autoplayTrigger) return;
					const icon = this.autoplayTrigger.querySelector("svg.icon use");
					if (icon) icon.setAttribute("xlink:href", "#icon-pause");
				}
			});
		};
	}

	/**
	 * Updates the labels for the specified chart.
	 * 
	 * @param {Chart} chart - The chart whose labels to be updated.
	 * @returns {void}
	 */  
	#updateChartLabels(chart) {
		const labelList = chart.wrapper.nextElementSibling;
		labelList.replaceChildren();
		chart.labels.forEach((label) => {
			const listItem = document.createElement("li");
			listItem.innerText = label.toLocaleString("en-US");
			labelList.append(listItem);
		});
	}

	/**
	 * Initializes the finance calculator.
	 * 
	 * @returns {void}
	 */
	#initFinanceCalculator() {
		const elem = document.querySelector("[data-finance-calculator]");
		const airInput = document.getElementById("annualInterestRate");
		const totalAmountInput = document.getElementById("totalAmount");
		if (elem && airInput && totalAmountInput) {
			const air = parseFloat(airInput.value);
			const totalAmount = parseFloat(totalAmountInput.value);
			this.financeCalculator = new FinanceCalculator({
				interestRate: FinanceCalculator.interestRatefromAPR(air),
				totalAmount: totalAmount,
				downPaymentRateInput: document.getElementById("downPaymentRate"),
				paymentPeriodsInput: document.getElementById("paymentPeriods"),
				totalAmountIndicator: elem.querySelector("[data-finance-calculator-total-amount-indicator]"),
				financedAmountIndicator: elem.querySelector("[data-finance-calculator-financed-amount-indicator]"),
				monthlyPaymentIndicator: elem.querySelector("[data-finance-calculator-monthly-payment-indicator]"),
				downPaymentAmountIndicator: elem.querySelector("[data-finance-calculator-down-payment-amount-indicator]"),
				totalPaymentIndicator: elem.querySelector("[data-finance-calculator-total-payment-indicator]"),
				paymentPeriodsIndicator: elem.querySelector("[data-finance-calculator-payment-periods-indicator]"),
				airIndicator: elem.querySelector("[data-finance-calculator-air-indicator]"),
				aprIndicator: elem.querySelector("[data-finance-calculator-apr-indicator]"),
				totalCostIndicator: elem.querySelector("[data-finance-calculator-total-cost-indicator]")
			});
			airInput.addEventListener(("input"), (event) => {
				if (this.financeCalculator === null) return;
				const air = parseFloat(airInput.value);
				this.financeCalculator.interestRate = FinanceCalculator.interestRatefromAPR(air);
				this.financeCalculator.update();
			});
			totalAmountInput.addEventListener(("input"), (event) => {
				if (this.financeCalculator === null) return;
				const totalAmount = parseFloat(totalAmountInput.value);
				this.financeCalculator.totalAmount = totalAmount;
				this.financeCalculator.update();
			});
		}
	}

	/**
	 * Event handler that is triggered when the breakpoint has changed.
	 * 
	 * @param {MediaQueryListEvent} event - The event to be handled.
	 * @returns {void}
	 */
	onBreakpointChange(event) {}
}

export { IndexPage };
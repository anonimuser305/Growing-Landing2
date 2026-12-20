import { DRAFT_KEY, readJSON, writeJSON } from "./storage.js";

let initialized = false;

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

export function initForm() {
    if (initialized) return;
    initialized = true;

    const form = document.querySelector("#contact-form");
    if (!form) return;

    const nameInput = form.querySelector("#contact-name");
    const emailInput = form.querySelector("#contact-email");
    const phoneInput = form.querySelector("#contact-phone");
    const serviceInput = form.querySelector("#contact-service");
    const messageInput = form.querySelector("#contact-message");
    const agreementInput = form.querySelector("#contact-agreement");

    const nameError = form.querySelector("#name-error");
    const emailError = form.querySelector("#email-error");
    const phoneError = form.querySelector("#phone-error");
    const serviceError = form.querySelector("#service-error");
    const messageError = form.querySelector("#message-error");
    const agreementError = form.querySelector("#agreement-error");

    const messageCount = form.querySelector("#message-count");
    const formFeedback = form.querySelector("#form-feedback");
    const submitBtn = form.querySelector('button[type="submit"]');

    let statusBox = form.querySelector("#form-status");
    if (!statusBox && submitBtn) {
        statusBox = document.createElement("div");
        statusBox.id = "form-status";
        statusBox.setAttribute("role", "status");
        statusBox.hidden = true;

        const spinner = document.createElement("span");
        spinner.className = "spinner";
        spinner.hidden = true;

        const statusText = document.createElement("span");
        statusText.id = "status-text";

        statusBox.append(spinner, statusText);
        submitBtn.before(statusBox);
    }

    const spinner = statusBox?.querySelector(".spinner");
    const statusText = statusBox?.querySelector("#status-text");

    function showResult(input, errorEl, message) {
        if (errorEl) errorEl.textContent = message;
        input?.classList.toggle("invalid", message !== "");
        input?.classList.toggle("valid", message === "");
        input?.setAttribute("aria-invalid", String(message !== ""));
        return message === "";
    }

    function validateName() {
        const val = nameInput?.value.trim() ?? "";
        let msg = "";
        if (val.length < 2 || val.length > 50) msg = "Имя должно содержать от 2 до 50 символов.";
        else if (!nameRe.test(val)) msg = "Используйте только буквы, пробелы и дефис.";
        return showResult(nameInput, nameError, msg);
    }

    function validateEmail() {
        const val = emailInput?.value.trim() ?? "";
        return showResult(emailInput, emailError, emailRe.test(val) ? "" : "Введите корректный email.");
    }

    function validatePhone() {
        const clean = (phoneInput?.value ?? "").trim().replace(/[\s()-]/g, "");
        return showResult(phoneInput, phoneError, phoneRe.test(clean) ? "" : "Введите номер в формате +996 (700) 123-456.");
    }

    function validateService() {
        return showResult(serviceInput, serviceError, serviceInput?.value ? "" : "Выберите услугу.");
    }

    function validateMessage() {
        const len = messageInput?.value.trim().length ?? 0;
        return showResult(
            messageInput,
            messageError,
            len >= 10 && len <= 500 ? "" : "Сообщение должно содержать от 10 до 500 символов."
        );
    }

    function validateAgreement() {
        return showResult(agreementInput, agreementError, agreementInput?.checked ? "" : "Необходимо дать согласие.");
    }

    function formatPhoneValue(raw) {
        let digits = raw.replace(/\D/g, "");
        if (digits.startsWith("996")) digits = digits.slice(3);
        digits = digits.slice(0, 9);
        let res = digits ? `+996 (${digits.slice(0, 3)}` : "";
        if (digits.length > 3) res += `) ${digits.slice(3, 6)}`;
        if (digits.length > 6) res += `-${digits.slice(6, 9)}`;
        return res;
    }

    phoneInput?.addEventListener("input", () => {
        phoneInput.value = formatPhoneValue(phoneInput.value);
    });

    const draftIds = ["contact-name", "contact-email", "contact-phone", "contact-service", "contact-message"];
    const savedDraft = readJSON(DRAFT_KEY, {});
    draftIds.forEach(id => {
        const el = form.querySelector(`#${id}`);
        if (el && typeof savedDraft[id] === "string") el.value = savedDraft[id];
        el?.addEventListener("input", () => {
            const next = {};
            draftIds.forEach(k => {
                const node = form.querySelector(`#${k}`);
                if (node) next[k] = node.value;
            });
            writeJSON(DRAFT_KEY, next);
            if (id === "contact-message" && messageCount) {
                messageCount.textContent = String(el.value.length);
            }
        });
    });

    if (messageInput && messageCount) {
        messageCount.textContent = String(messageInput.value.length);
    }

    function setStatus(type, msg = "") {
        if (!statusBox || !spinner || !statusText || !submitBtn) return;
        statusBox.classList.remove("loading", "success", "error");
        statusBox.classList.add(type);
        statusBox.hidden = false;
        spinner.hidden = type !== "loading";
        statusText.textContent = msg;
        submitBtn.disabled = type === "loading";
    }

    function sendForm(success = true) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (success) resolve("Заявка принята!");
                else reject(new Error("Ошибка отправки. Попробуйте ещё раз."));
            }, 1200);
        });
    }

    let sending = false;
    form.addEventListener("submit", async e => {
        e.preventDefault();
        if (sending) return;

        const ok = [
            validateName(),
            validateEmail(),
            validatePhone(),
            validateService(),
            validateMessage(),
            validateAgreement()
        ].every(Boolean);

        if (!ok) {
            if (formFeedback) formFeedback.textContent = "Пожалуйста, исправьте ошибки в форме.";
            return;
        }

        sending = true;
        setStatus("loading", "Отправляем...");
        try {
            const res = await sendForm(Math.random() > 0.2);
            form.reset();
            if (messageCount) messageCount.textContent = "0";
            if (formFeedback) formFeedback.textContent = "";
            localStorage.removeItem(DRAFT_KEY);
            [
                [nameInput, nameError],
                [emailInput, emailError],
                [phoneInput, phoneError],
                [serviceInput, serviceError],
                [messageInput, messageError],
                [agreementInput, agreementError]
            ].forEach(([inp, err]) => {
                if (err) err.textContent = "";
                inp?.classList.remove("invalid", "valid");
                inp?.removeAttribute("aria-invalid");
            });
            setStatus("success", res);
        } catch (err) {
            setStatus("error", err.message);
        } finally {
            sending = false;
            if (submitBtn) submitBtn.disabled = false;
        }
    });
}
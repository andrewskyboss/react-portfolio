import emailjs from '@emailjs/browser';

const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'user_dZ2tuIh8l1eKkXWGiLT7s';
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_u9b5bpg';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_4bc1e0j';

/**
 * Sends form data via EmailJS.
 */
export async function sendWithEmailJs(_formData, formElement) {
    await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formElement,
        { publicKey: EMAILJS_PUBLIC_KEY }
    );
}

/**
 * Example universal JSON endpoint sender (works with Formspree, Web3Forms, or custom APIs).
 */
export function createJsonEndpointSender(endpointUrl, extraPayload = {}) {
    return async function sendToEndpoint(formData) {
        const response = await fetch(endpointUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json'
            },
            body: JSON.stringify({
                ...extraPayload,
                ...formData
            })
        });

        if (!response.ok) {
            throw new Error(`Form request failed with status ${response.status}`);
        }

        return response.json();
    };
}


/** Second provider **/

const DEFAULT_WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '177483e6-f14f-4aa3-a57f-797de3f6f531';

/**
 * Creates a submit handler for Web3Forms using FormData.
 * Accepts either (formData, formElement) from ContactForm or a standalone submit event.
 */
export function createWeb3FormsSender(accessKey = DEFAULT_WEB3FORMS_KEY) {
    return async function sendWithWeb3Forms(_formData, formElement) {
        if (!formElement) {
            throw new Error('Missing form element for Web3Forms submission.');
        }

        const payload = new FormData(formElement);
        payload.append('access_key', accessKey);

        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: payload
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || 'Web3Forms submission failed.');
        }

        return data;
    };
}

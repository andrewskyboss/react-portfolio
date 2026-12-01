import { useState } from 'react';
import styles from './ContactForm.module.css';

const INITIAL_FORM_STATE = {
    nameFull: '',
    companyName: '',
    emailAddress: '',
    phoneNumber: '',
    address: '',
    message: ''
};

/**
 * Universal ContactForm component.
 *
 * @param {Function} onSubmitForm - Async handler receiving (formData, formElement).
 *                                  Should throw an Error on failure.
 * @param {Function} onSuccess - Optional callback after successful submission
 *                               (e.g., navigate('/thank-you', { state: { name: formData.nameFull } })).
 * @param {string} className - Optional extra class on the wrapper row.
 */
export default function ContactForm({
    onSubmitForm,
    onSuccess,
    className = ''
}) {
    const [formData, setFormData] = useState(INITIAL_FORM_STATE);
    const [statusMessage, setStatusMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleReset = () => {
        setFormData(INITIAL_FORM_STATE);
        setStatusMessage('');
        setIsError(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatusMessage('');
        setIsError(false);

        if (typeof onSubmitForm !== 'function') {
            setIsError(true);
            setStatusMessage('No form submission handler configured.');
            return;
        }

        setIsSubmitting(true);

        try {
            await onSubmitForm(formData, e.currentTarget);
            const submittedName = formData.nameFull;
            setFormData(INITIAL_FORM_STATE);
            setStatusMessage('Thank you. I will be in touch with you.');

            if (typeof onSuccess === 'function') {
                onSuccess({ name: submittedName, formData });
            }
        } catch (error) {
            console.error('Contact form submission failed:', error);
            setIsError(true);
            setStatusMessage('Sorry, something went wrong. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className={`row contact-form-section ${styles.formSection} ${className}`}>
            <form
                className={`contact-form-form ${styles.contactForm}`}
                id="contact-us-form"
                onSubmit={handleSubmit}
                onReset={handleReset}
            >
                <input
                    type="text"
                    name="nameFull"
                    id="nameFull"
                    value={formData.nameFull}
                    onChange={handleChange}
                    className={`form-input ${styles.formInput}`}
                    placeholder="Your Name *"
                    required
                />

                <input
                    type="text"
                    name="companyName"
                    id="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    className={`form-input ${styles.formInput}`}
                    placeholder="Company Name"
                />

                <input
                    type="email"
                    name="emailAddress"
                    id="emailAddress"
                    value={formData.emailAddress}
                    onChange={handleChange}
                    className={`form-input ${styles.formInput}`}
                    placeholder="Email *"
                    required
                />

                <input
                    type="tel"
                    name="phoneNumber"
                    id="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className={`form-input ${styles.formInput}`}
                    placeholder="Phone *"
                    required
                />

                <input
                    type="text"
                    name="address"
                    id="address"
                    value={formData.address}
                    onChange={handleChange}
                    className={`form-input ${styles.formInput}`}
                    placeholder="Address"
                />

                <textarea
                    rows="4"
                    cols="12"
                    name="message"
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`form-input textarea ${styles.formInput} ${styles.textarea}`}
                    placeholder="Message *"
                    required
                />

                <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex="-1"
                    autoComplete="off"
                    style={{ display: 'none' }}
                />

                <div className={styles.actions}>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Sending...' : 'Send a Message'}
                    </button>

                    <button
                        type="reset"
                        className="btn btn-secondary"
                        disabled={isSubmitting}
                    >
                        Clear Fields
                    </button>
                </div>

                {statusMessage && (
                    <p
                        id="confirmation-title"
                        role="status"
                        aria-live="polite"
                        className={`${styles.statusMessage} ${isError ? styles.error : styles.success}`}
                    >
                        {statusMessage}
                    </p>
                )}
            </form>
        </div>
    );
}
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useSearchParams } from "react-router-dom";
import { FiAlertCircle, FiCheckCircle } from "react-icons/fi";
import Button from "../atom/Button";
import { siteContent } from "../../content/siteContent";
import { fill } from "../../utils/content";

const { contact, contactPage, pricing, settings } = siteContent;
const t = contactPage.form;

type FieldName = "name" | "email" | "company" | "teamSize" | "plan" | "message";
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "error";

// Built from the pricing plans so the dropdown always matches the Pricing section.
const planOptions = [
  { value: "", label: t.planNotSure, name: "" },
  ...pricing.plans.map((plan) => ({
    value: plan.id,
    name: plan.name,
    label:
      plan.monthlyPrice === 0
        ? `${plan.name} (${pricing.freeText})`
        : `${plan.name} (${pricing.currency}${plan.monthlyPrice}/${pricing.period})`,
  })),
];

const teamSizeOptions = ["", ...t.teamSizes];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (values: FormValues): FormErrors => {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = t.errors.nameRequired;
  if (!values.email.trim()) errors.email = t.errors.emailRequired;
  else if (!EMAIL_PATTERN.test(values.email.trim()))
    errors.email = t.errors.emailInvalid;
  if (values.message.trim().length < 10)
    errors.message = t.errors.messageTooShort;
  return errors;
};

const inputClasses = (hasError: boolean) =>
  `w-full rounded-xl border-2 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition focus:ring-4 ${
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
      : "border-gray-200 focus:border-primary-500 focus:ring-primary-200"
  }`;

const ContactForm = () => {
  const formId = useId();
  const [searchParams] = useSearchParams();
  const planFromUrl = searchParams.get("plan") ?? "";
  const initialPlan = planOptions.some((p) => p.value === planFromUrl)
    ? planFromUrl
    : "";

  const emptyValues: FormValues = {
    name: "",
    email: "",
    company: "",
    teamSize: "",
    plan: initialPlan,
    message: "",
  };

  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>(
    {},
  );
  const [status, setStatus] = useState<Status>("idle");
  const [sentName, setSentName] = useState("");
  const successRef = useRef<HTMLDivElement | null>(null);

  // Bring the confirmation into view and announce it.
  useEffect(() => {
    if (status !== "success") return;
    const panel = successRef.current;
    if (!panel) return;
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [status]);

  const fieldId = (name: FieldName) => `${formId}-${name}`;
  const errorId = (name: FieldName) => `${formId}-${name}-error`;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const name = e.target.name as FieldName;
    const next = { ...values, [name]: e.target.value };
    setValues(next);
    if (touched[name]) setErrors(validate(next));
  };

  const handleBlur = (name: FieldName) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });

    const firstInvalid = (Object.keys(nextErrors) as FieldName[])[0];
    if (firstInvalid) {
      document.getElementById(fieldId(firstInvalid))?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const endpoint = settings.contactFormEndpoint.trim();
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(values),
        });
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      } else {
        // No endpoint configured: pretend to send so the flow can be demoed.
        await new Promise((resolve) => setTimeout(resolve, 700));
      }
      setSentName(values.name.trim().split(" ")[0]);
      setStatus("success");
      setValues(emptyValues);
      setTouched({});
    } catch {
      setStatus("error");
    }
  };

  const showError = (name: FieldName) => touched[name] && errors[name];

  if (status === "success") {
    return (
      <div
        ref={successRef}
        role="status"
        tabIndex={-1}
        className="flex min-h-[28rem] flex-col items-center justify-center gap-4 py-12 text-center outline-none"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-secondary-400">
          <FiCheckCircle size={32} aria-hidden="true" />
        </span>
        <h2 className="font-heading text-3xl font-extrabold text-gray-900">
          {fill(t.successTitle, { name: sentName })}
        </h2>
        <p className="max-w-sm text-gray-600">
          {t.successText} {contact.responseTime}.
        </p>
        <Button value={t.sendAnotherLabel} onClick={() => setStatus("idle")} />
      </div>
    );
  }

  const selectedPlan = planOptions.find(
    (p) => p.value === values.plan && p.value,
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {selectedPlan && (
        <p className="self-start rounded-full bg-secondary-300 px-4 py-1.5 text-sm font-bold text-secondary-darkest">
          {fill(t.planPickedText, { plan: selectedPlan.name })}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label={t.nameLabel}
          htmlFor={fieldId("name")}
          error={showError("name")}
          errorId={errorId("name")}
          required
        >
          <input
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            placeholder={t.namePlaceholder}
            value={values.name}
            onChange={handleChange}
            onBlur={() => handleBlur("name")}
            aria-invalid={Boolean(showError("name"))}
            aria-describedby={showError("name") ? errorId("name") : undefined}
            className={inputClasses(Boolean(showError("name")))}
          />
        </Field>

        <Field
          label={t.emailLabel}
          htmlFor={fieldId("email")}
          error={showError("email")}
          errorId={errorId("email")}
          required
        >
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={t.emailPlaceholder}
            value={values.email}
            onChange={handleChange}
            onBlur={() => handleBlur("email")}
            aria-invalid={Boolean(showError("email"))}
            aria-describedby={showError("email") ? errorId("email") : undefined}
            className={inputClasses(Boolean(showError("email")))}
          />
        </Field>

        <Field label={t.companyLabel} htmlFor={fieldId("company")}>
          <input
            id={fieldId("company")}
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={t.companyPlaceholder}
            value={values.company}
            onChange={handleChange}
            className={inputClasses(false)}
          />
        </Field>

        <Field label={t.teamSizeLabel} htmlFor={fieldId("teamSize")}>
          <select
            id={fieldId("teamSize")}
            name="teamSize"
            value={values.teamSize}
            onChange={handleChange}
            className={inputClasses(false)}
          >
            {teamSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size || t.teamSizePlaceholder}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label={t.planLabel} htmlFor={fieldId("plan")}>
        <select
          id={fieldId("plan")}
          name="plan"
          value={values.plan}
          onChange={handleChange}
          className={inputClasses(false)}
        >
          {planOptions.map((plan) => (
            <option key={plan.value} value={plan.value}>
              {plan.label}
            </option>
          ))}
        </select>
      </Field>

      <Field
        label={t.messageLabel}
        htmlFor={fieldId("message")}
        error={showError("message")}
        errorId={errorId("message")}
        required
      >
        <textarea
          id={fieldId("message")}
          name="message"
          rows={5}
          placeholder={t.messagePlaceholder}
          value={values.message}
          onChange={handleChange}
          onBlur={() => handleBlur("message")}
          aria-invalid={Boolean(showError("message"))}
          aria-describedby={
            showError("message") ? errorId("message") : undefined
          }
          data-lenis-prevent
          className={`${inputClasses(Boolean(showError("message")))} resize-y`}
        />
      </Field>

      {status === "error" && (
        <p
          role="alert"
          className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
        >
          <FiAlertCircle aria-hidden="true" />
          {t.errors.sendFailed} {contact.email}.
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-600">{contact.responseTime}.</p>
        <Button
          type="submit"
          value={status === "submitting" ? t.sendingLabel : t.submitLabel}
          disabled={status === "submitting"}
          classes="w-full sm:w-auto"
        />
      </div>
    </form>
  );
};

interface FieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string | false;
  errorId?: string;
  children: React.ReactNode;
}

const Field = ({
  label,
  htmlFor,
  required,
  error,
  errorId,
  children,
}: FieldProps) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={htmlFor} className="text-sm font-bold text-gray-800">
      {label}
      {required && (
        <span className="text-primary-600" aria-hidden="true">
          {" "}
          *
        </span>
      )}
    </label>
    {children}
    {error && (
      <p
        id={errorId}
        className="flex items-center gap-1.5 text-sm font-semibold text-red-600"
      >
        <FiAlertCircle aria-hidden="true" />
        {error}
      </p>
    )}
  </div>
);

export default ContactForm;

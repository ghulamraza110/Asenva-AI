import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Photo } from "../components/Photo";
import { industries } from "../data/industries";
import { site } from "../site";

type Field = "name" | "email" | "organization" | "industry" | "message";
type Values = Record<Field, string>;
type Result = { kind: "idle" | "sending" | "sent" | "failed" | "unconfigured" };

const empty: Values = { name: "", email: "", organization: "", industry: "", message: "" };
const order: Field[] = ["name", "email", "organization", "industry", "message"];

function validate(v: Values) {
  const errors: Partial<Values> = {};
  if (!v.name.trim()) errors.name = "Enter your name.";
  if (!v.email.trim()) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    errors.email = "Check the email address. It should look like name@example.com.";
  if (!v.organization.trim()) errors.organization = "Enter your organization.";
  if (!v.industry) errors.industry = "Choose an industry.";
  if (v.message.trim().length < 10) errors.message = "Tell us a little more, at least 10 characters.";
  return errors;
}

export function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [tried, setTried] = useState(false);
  const [result, setResult] = useState<Result>({ kind: "idle" });
  const [copied, setCopied] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const asText = order.map((k) => `${k[0].toUpperCase()}${k.slice(1)}: ${values[k].trim()}`).join("\n");
  const mailto = site.contactEmail
    ? `mailto:${site.contactEmail}?subject=${encodeURIComponent("PurezaWala demo request")}&body=${encodeURIComponent(asText)}`
    : "";

  function change(key: Field, value: string) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (tried) setErrors(validate(next));
    if (result.kind !== "sending") setResult({ kind: "idle" });
    setCopied(false);
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setTried(true);
    const found = validate(values);
    setErrors(found);
    const first = order.find((k) => found[k]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    if (!site.contactEndpoint) return setResult({ kind: "unconfigured" });
    setResult({ kind: "sending" });
    try {
      const res = await fetch(site.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(order.map((k) => [k, values[k].trim()]))),
        signal: AbortSignal.timeout(20_000),
      });
      if (!res.ok) throw new Error(String(res.status));
      setResult({ kind: "sent" });
      setValues(empty);
      setTried(false);
    } catch {
      setResult({ kind: "failed" });
    }
  }

  const props = (key: Field) => ({
    id: key,
    name: key,
    value: values[key],
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
    onChange: (e: { target: { value: string } }) => change(key, e.target.value),
    className: `mt-2 block w-full rounded-[4px] border bg-white px-3.5 py-3 text-base ${key === "message" ? "" : "h-12"} ${errors[key] ? "border-alert" : "border-steel"}`,
  });
  const field = (key: Field, label: string, control: ReactNode, wide = false) => (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={key} className="font-semibold">
        {label}
      </label>
      {control}
      {errors[key] && (
        <p id={`${key}-error`} className="mt-1.5 text-[0.95rem] text-alert">
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <div className="lg:grid lg:grid-cols-[1fr_1.25fr]">
      <div className="flex flex-col bg-forest text-white">
        <div className="px-[clamp(1.25rem,4vw,3rem)] py-12 lg:py-20 lg:pl-[max(clamp(1.25rem,4vw,3rem),calc((100vw-84rem)/2+3rem))]">
          <h1 className="display max-w-[10ch] text-[clamp(2.75rem,5.4vw,5rem)]">Let’s look at your kitchen.</h1>
          <p className="mt-7 max-w-md text-lg text-white/80">
            A walkthrough uses recorded video, so nothing has to be installed. It helps to know what you cook, how many
            people work a shift, and whether you already have cameras.
          </p>
          <div className="mt-8 max-w-md border-t border-white/20 pt-6 text-white/80">
            {site.contactEmail ? (
              <p>
                Prefer email?{" "}
                <a className="link text-white" href={`mailto:${site.contactEmail}`}>
                  {site.contactEmail}
                </a>
              </p>
            ) : (
              <p>An email address will be listed here soon.</p>
            )}
          </div>
        </div>
        <Photo
          name="pass"
          alt="Cooks seen through the window of a restaurant kitchen"
          sizes="(min-width: 64rem) 45vw, 100vw"
          className="h-64 w-full lg:min-h-[20rem] lg:flex-1"
        />
      </div>

      <div className="px-[clamp(1.25rem,4vw,3rem)] py-12 lg:py-20 lg:pr-[max(clamp(1.25rem,4vw,3rem),calc((100vw-84rem)/2+3rem))] lg:pl-16">
        <form ref={form} onSubmit={submit} noValidate className="max-w-2xl">
          <h2 className="heading text-3xl">Request a demo</h2>
          <div className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2">
            {field("name", "Name", <input type="text" autoComplete="name" {...props("name")} />)}
            {field("email", "Email", <input type="email" autoComplete="email" {...props("email")} />)}
            {field(
              "organization",
              "Organization",
              <input type="text" autoComplete="organization" {...props("organization")} />,
            )}
            {field(
              "industry",
              "Industry",
              <select {...props("industry")}>
                <option value="">Choose one</option>
                {industries.map((i) => (
                  <option key={i.id}>{i.name}</option>
                ))}
                <option>Investor or incubator</option>
                <option>Something else</option>
              </select>,
            )}
            {field("message", "Message", <textarea rows={6} {...props("message")} />, true)}
          </div>
          <button type="submit" className="btn btn-dark mt-7 w-full sm:w-auto" disabled={result.kind === "sending"}>
            {result.kind === "sending" ? "Sending" : "Send request"}
          </button>

          <div aria-live="polite" className="mt-6">
            {result.kind === "sent" && (
              <p className="border-l-4 border-emerald bg-white p-5">
                <span className="font-semibold">Your request was sent.</span> We’ll reply to the email address you gave.
              </p>
            )}
            {result.kind === "failed" && (
              <p className="border-l-4 border-alert bg-white p-5">
                <span className="font-semibold">Your request wasn’t sent.</span> The form service didn’t accept it. Your
                answers are still here, so you can try again.
                {mailto && (
                  <>
                    {" "}
                    Or{" "}
                    <a className="link" href={mailto}>
                      send it by email
                    </a>
                    .
                  </>
                )}
              </p>
            )}
            {result.kind === "unconfigured" && (
              <div className="border-l-4 border-check bg-white p-5">
                <p>
                  <span className="font-semibold">Your request wasn’t sent.</span> This form isn’t connected to an inbox
                  yet.{" "}
                  {mailto
                    ? "You can email the same message instead."
                    : "You can copy your message and send it once contact details are listed."}
                </p>
                {mailto ? (
                  <a className="btn btn-dark mt-4" href={mailto}>
                    Open in email
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn-line mt-4"
                    onClick={() =>
                      navigator.clipboard.writeText(asText).then(
                        () => setCopied(true),
                        () => setCopied(false),
                      )
                    }
                  >
                    {copied ? "Copied" : "Copy message"}
                  </button>
                )}
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

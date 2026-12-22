import type { ComponentProps, ReactNode } from "react";

interface FieldProps {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  children: (props: {
    id: string;
    name: string;
    className: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
  }) => ReactNode;
}

/** A label, its control and the message under it, wired together for screen readers. */
export function Field({ name, label, hint, error, children }: FieldProps) {
  const id = `field-${name}`;
  const note = error ?? hint;

  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-medium">
        {label}
      </label>
      {children({
        id,
        name,
        className: "field",
        "aria-invalid": Boolean(error),
        "aria-describedby": note ? `${id}-note` : undefined,
      })}
      {note && (
        <p
          id={`${id}-note`}
          className={`mt-1 text-[0.95rem] ${error ? "font-medium text-rust" : "text-muted"}`}
        >
          {note}
        </p>
      )}
    </div>
  );
}

type TextFieldProps = Omit<FieldProps, "children"> & ComponentProps<"input">;

export function TextField({ name, label, hint, error, ...input }: TextFieldProps) {
  return (
    <Field name={name} label={label} hint={hint} error={error}>
      {(props) => <input {...input} {...props} />}
    </Field>
  );
}

type SelectFieldProps = Omit<FieldProps, "children"> &
  ComponentProps<"select"> & { options: string[]; placeholder?: string };

export function SelectField({
  name,
  label,
  hint,
  error,
  options,
  placeholder,
  ...select
}: SelectFieldProps) {
  return (
    <Field name={name} label={label} hint={hint} error={error}>
      {(props) => (
        <select {...select} {...props}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      )}
    </Field>
  );
}

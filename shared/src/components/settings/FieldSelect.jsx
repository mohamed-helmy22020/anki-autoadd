'use client';

export function FieldSelect({ label, value, fields, onChange, placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      {fields.length > 0 ? (
        <select value={value} onChange={(event) => onChange(event.target.value)}>
          {fields.map((field) => (
            <option key={field} value={field}>
              {field}
            </option>
          ))}
        </select>
      ) : (
        <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
      )}
    </label>
  );
}

export function alignFields(fields, frontField, backField) {
  if (fields.length === 0) return { frontField, backField };

  const front = fields.includes(frontField) ? frontField : fields[0];
  const back = fields.includes(backField)
    ? backField
    : fields.find((field) => field !== front) ?? fields[0];

  return { frontField: front, backField: back };
}

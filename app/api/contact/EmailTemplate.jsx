export function EmailTemplate({ name, message }) {
  return `
    <div>
      <h3>From ${name}</h3>
      <p>${message}</p>
    </div>
  `;
}

export function EmailTemplate({ name, phone }) {
  return `
    <div>
      <h3>De la ${name}</h3>
      <p>Telefon: ${phone}</p>
    </div>
  `;
}

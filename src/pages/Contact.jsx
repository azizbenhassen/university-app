import "./Pages.css";

function Contact() {
  return (
    <section className="page">
      <h2>Contact</h2>
      <p>Pour toute question, vous pouvez contacter l'administration de l'université.</p>

      <ul className="detail-infos">
        {/* Coordonnées à adapter selon votre établissement */}
        <li><span>Établissement :</span> Institut Supérieur d'Informatique de Mahdia (ISIMa)</li>
        <li><span>Adresse :</span> Route de Réjiche, Mahdia, Tunisie</li>
        <li><span>Email :</span> contact@isima.u-monastir.tn</li>
        <li><span>Téléphone :</span> +216 73 000 000</li>
        <li><span>Horaires :</span> Du lundi au vendredi, de 8h30 à 17h</li>
      </ul>
    </section>
  );
}

export default Contact;

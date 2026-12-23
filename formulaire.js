// GitHub Pages ne peut pas recevoir de formulaire :
// on ouvre la messagerie du visiteur avec le message déjà rempli.
const ADRESSE = "contact@example.com"; // remplacez par votre vraie adresse e-mail

document.querySelectorAll("form").forEach(form => {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const lignes = [...new FormData(form)].map(([champ, valeur]) => champ + " : " + valeur);
    const sujet = "Demande depuis le site NEWS TIC SERVICE";
    location.href = "mailto:" + ADRESSE +
      "?subject=" + encodeURIComponent(sujet) +
      "&body=" + encodeURIComponent(lignes.join("\n"));

    let note = form.querySelector(".note-envoi");
    if (!note) {
      note = document.createElement("p");
      note.className = "note-envoi alert alert-info m-3";
      note.setAttribute("role", "status");
      form.append(note);
    }
    note.textContent = "Envoyez le message depuis votre messagerie. Si elle ne s’ouvre pas, écrivez à " + ADRESSE + ".";
  });
});

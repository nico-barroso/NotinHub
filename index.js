async function obtenerNotas() {
  const res = await fetch("http://localhost:3000/api/notes");
  const data = await res.json();

  const p = document.querySelector("#prueba");

  // Recorrer todas las páginas y mostrar los nombres
  data.results.forEach((page) => {
    const titleArray = page.properties.Name.title;

    if (titleArray.length > 0) {
      const title = titleArray[0].text.content; // CORRECCIÓN: content
      // Si quieres añadir varios nombres, concatena
      p.innerHTML += `${title}<br>`;
    }
  });
}

obtenerNotas();

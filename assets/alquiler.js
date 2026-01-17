const sectionAlquiler = document.querySelector("#alquiler");
for (let p of propAlquiler) {
    sectionAlquiler.innerHTML += `
        <div class="card">
            <img src="${p.src}" alt="${p.titulo}">
            <h3>${p.titulo}</h3>
            <p>${p.descripcion}</p>
            <p><i class="fas fa-bed"></i> Habitaciones: ${p.habitaciones} | <i class="fas fa-bath"></i> Baños: ${p.baños}</p>
            <p class="${p.fumar ? 'text-success' : 'text-danger'}">
                <i class="fas ${p.fumar ? 'fa-smoking' : 'fa-smoking-ban'}"></i>
                ${p.fumar ? 'Permitido fumar' : 'No se permite fumar'}
            </p>
            <p class="${p.mascotas ? 'text-success' : 'text-danger'}">
                <i class="fas ${p.mascotas ? 'fa-paw' : 'fa-ban'}"></i>
                ${p.mascotas ? 'Mascotas permitidas' : 'No se permiten mascotas'}
            </p>
        </div>
    `;
}
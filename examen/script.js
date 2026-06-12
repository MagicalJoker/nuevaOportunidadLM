let listaExamen = [];
let ids = 1;

class Examen {
    constructor(asignatura, comentario, duracionMin, fecha, aprobados, suspensos, id) {
        this.asignatura = asignatura; 
        this.comentario = comentario; 
        this.duracionMin = duracionMin;
        this.fecha = new Date(fecha); // Nos aseguramos de que sea un objeto Date
        this.aprobados = aprobados;
        this.suspensos = suspensos; 
        this.id = id;
    }

    // Formateo de la fecha propia del objeto a formato DD/MM/YYYY
    formateoFecha() { 
        const dia = String(this.fecha.getDate()).padStart(2, '0');
        const mes = String(this.fecha.getMonth() + 1).padStart(2, '0');
        const anio = this.fecha.getFullYear();
        return `${dia}/${mes}/${anio}`;
    }

    // Calcula el total de alumnos presentados en este examen
    numeroPresentados() {
        return Number(this.aprobados) + Number(this.suspensos);
    }
}

// Sumamos todo y dividimos entre el nº de exqmenes en la lista
function actualizarMediaAsistencia() {
    const parrafo = document.getElementById("media");
    if (!parrafo) return;

    if (listaExamen.length === 0) {
        parrafo.innerHTML = "No hay datos para realizar la media de asistencia";
        return;
    }

    let totalAsistencia = 0;
    listaExamen.forEach(examen => {
        totalAsistencia += Number(examen.aprobados);
    });

    const media = Math.round(totalAsistencia / listaExamen.length);//Redondeo de toda la vida de Dios
    parrafo.innerHTML = "La media de asistencia a los exámenes es de" + media + "alumnos";
}

function anadirExamen() {
    const asignatura = document.getElementById("asignatura").value;
    const comentario = document.getElementById("comentario").value;
    const duracionMin = Number(document.getElementById("duracionMin").value);
    const fechaInput = document.getElementById("fechaExamen").value;

    if (!asignatura || !fechaInput) {
        alert("Por favor, rellena al menos la asignatura y la fecha.");
        return;
    }

    const fecha = new Date(fechaInput);
    const aprobados = 0; 
    const suspensos = 0;  
    const id = ids;

    // VALIDACIÓN: ¿Los alumnos ya tienen un examen ese día?
    const fechaString = fecha.toISOString().split('T')[0];
    const existe = listaExamen.some(examen => examen.fecha.toISOString().split('T')[0] === fechaString);

    if (existe) { 
        alert("¿Acaso quieres matar a los alumnos o qué? Ya tienen un examen ese día.");
        return; 
    }

    // Creación de nuevo objeto con los datos recogidos 
    const nuevoExamen = new Examen(asignatura, comentario, duracionMin, fecha, aprobados, suspensos, id);
    listaExamen.push(nuevoExamen);
    ids++;
    console.log("Examen añadido correctamente");

    // Redibujar la tabla y actualizar estadísticas
    escribirTabla();
}




function eliminarExamen(idBuscar) {

     const fUsuario = new Date();
     const fUsuarioAux = 0;
     const fExamen = new Date();
    // const existe = listaExamen.some
     
     /**
      * fUsuarioAux = prompt("Introduzca la fecha del examen para que sea eliminado con formato DD/MM/YYYY") {
         
        
    }
      */

    //PRIMERO QUE SE CUMPLA CONDICION DE FECHAUSUARIOPROMT = FECHAEXAMEN
    listaExamen = listaExamen.filter(examen => examen.id !== idBuscar);
    escribirTabla();
}

        //APROBADOS != PRESENTADOS. NO CAMBIO VARIABLES 
function modificarAprobados(idBuscar) {
    const examen = listaExamen.find(e => e.id === idBuscar);
    if (examen) {
        const nuevosAprobados = prompt("Introduce los presentados:");
        if (nuevosAprobados !== null) {
            const valor = Number(nuevosAprobados);
            
            // VALIDACIÓN: La suma de aprobados + suspensos no puede ser superior a 30
                //if (valor + examen.suspensos > 30) {
            if (valor > 30) {
                alert("Error -> El total de alumnos no puede superar los 30.");
            } else if (valor < 0 || isNaN(valor)) {
                alert("Introduce un número válido mayor o igual a 0.");
            } else if (valor < examen.suspensos){
                alert("Asi no es")
            }
            else {
                examen.aprobados = valor;
                escribirTabla();
            }
        }
    }
}

function modificarSuspensos(idBuscar) {
    const examen = listaExamen.find(e => e.id === idBuscar);
    if (examen) {
        const nuevosSuspensos = prompt("Introduce los suspensos");
        if (nuevosSuspensos !== null) {
            const valor = Number(nuevosSuspensos);
            
            // VALIDACIÓN: La suma de aprobados + suspensos no puede ser superior a 30
                //if (examen.aprobados + valor > 30) {
            if (valor > examen.aprobados) {
                alert("Error -> No pueden suspender mas de los que se presentan");
            } else if (valor < 0 || isNaN(valor)) {
                alert("Introduce un número válido mayor o igual a 0.");
            } else {
                examen.suspensos = valor;
                escribirTabla();
            }
        }
    }
}

function escribirTabla() {
    const cuerpo = document.getElementById("cuerpoTabla");
    if (!cuerpo) return;
    
    cuerpo.innerHTML = ""; 

    listaExamen.forEach(function (examen) {
        const fila = document.createElement("tr");

        // CELDA ASIGNATURA
        const tdAsignatura = document.createElement("td");
        tdAsignatura.textContent = examen.asignatura;
        fila.appendChild(tdAsignatura);

        // CELDA COMENTARIO
        const tdComentario = document.createElement("td");
        tdComentario.textContent = examen.comentario;
        fila.appendChild(tdComentario);
        
        // CELDA DURACION EN MIN
        const tdDuracion = document.createElement("td");
        tdDuracion.textContent = examen.duracionMin;
        fila.appendChild(tdDuracion);

        // CELDA FECHA
        const tdFecha = document.createElement("td");
        tdFecha.textContent = examen.formateoFecha();
        fila.appendChild(tdFecha);

        // CELDA APROBADOS
        const tdAprobados = document.createElement("td");
        tdAprobados.textContent = examen.aprobados;
        fila.appendChild(tdAprobados);

        // CELDA SUSPENSOS
        const tdSuspensos = document.createElement("td");
        tdSuspensos.textContent = examen.suspensos;
        fila.appendChild(tdSuspensos);

        
        /**  // CELDA PRESENTADOS TOTALES
         * const tdPresentados = document.createElement("td");
         * tdPresentados.textContent = examen.numeroPresentados();
         * fila.appendChild(tdPresentados);
         */
        
        // --- ACCIONES (BOTONES SIN ESTILOS INLINE) ---
        const tdAcciones = document.createElement("td");

        // Botón Modificar Aprobados
        const btnAprobados = document.createElement("button");
        const fechaHoy0 = new Date();
        btnAprobados.textContent = "+ Presentados";
        btnAprobados.disabled = examen.fecha > fechaHoy0;
        btnAprobados.onclick = function() { 
            modificarAprobados(examen.id); 
        };
        tdAcciones.appendChild(btnAprobados);

        // Botón Modificar Suspensos
        const btnSuspensos = document.createElement("button");
        const fechaHoy1 = new Date();
        btnSuspensos.textContent = "+ Suspensos";
        btnSuspensos.disabled = examen.fecha > fechaHoy1;
        btnSuspensos.onclick = function() { 
            modificarSuspensos(examen.id); 
        };
        tdAcciones.appendChild(btnSuspensos);

        // Botón Eliminar
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.onclick = function() { 
            eliminarExamen(examen.id); 
        };
        tdAcciones.appendChild(btnEliminar);

        fila.appendChild(tdAcciones);
        cuerpo.appendChild(fila);
    });

    // Actualizamos la media general
    actualizarMediaAsistencia();
}
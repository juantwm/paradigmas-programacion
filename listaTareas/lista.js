"use strict";
const {preguntar, cerrar} = require('./io.js');

const listaDeTareas = [];

function crearTarea(titulo, descripcion, vencimiento, dificultad, estado) {
    return {
        Id: listaDeTareas.length + 1,
        Titulo: titulo,
        Descripcion: descripcion,
        Estado: estado,
        Fecha: new Date().toLocaleDateString(),
        Vencimiento: vencimiento,
        Dificultad: dificultad
    };
}

async function agregarTarea() {
    
    console.log(`Estas creando una nueva tarea.`);


    let titulo = await preguntar("1.Ingrese el titulo:");
    while (titulo.length <= 0) {
        console.log("ERROR. Debe ingresar al menos un caracter. Vuelva a intentarlo: \n");
        titulo = await preguntar("1.Ingrese el titulo:");
    }

    let descripcion = await preguntar("2. Ingrese la descripcion:");
    while (descripcion.length <= 0) {
        console.log("ERROR. Debe ingresar al menos un caracter. Vuelva a intentarlo: \n");
        descripcion = await preguntar("2. Ingrese la descripcion:");
    }

    let estado = await seleccionarEstado();

    let dificultad = await seleccionarDificultad();

    let vencimiento = await preguntar("Fecha de vencimiento DD/MM/AAAA: ");

    listaDeTareas.push(crearTarea(titulo, descripcion, vencimiento, dificultad, estado));
    console.log('¡✅ Datos guardados!.');
    
}

async function seleccionarDificultad() {
    
    let opcion = parseInt(await preguntar("Dificultad [1] Fácil [2] Medio [3] Difícil:"), 10);

    while (Number.isNaN(opcion) || opcion < 1 || opcion > 3) {
        console.log("ERROR. Opcion incorrecta! Vuelva a intentarlo:");
        // mejor volver a pedir con prompt claro
        opcion = parseInt(await preguntar("Dificultad [1] Fácil [2] Medio [3] Difícil:"), 10);
    }

    switch (opcion) {
        case 1: return "⭐";
        case 2: return "⭐⭐";
        case 3: return "⭐⭐⭐";
    }
}

async function seleccionarEstado()
{
    let opcion = parseInt(await preguntar("Estado ([1] Pendiente / [2] En curso / [3] Terminada / [4] Cancelada):"), 10);
    
        while(Number.isNaN(opcion) || opcion <1 || opcion>4)
        {
            console.log("ERROR. Opcion incorrecta! Vuelva a intentarlo: \n");
            opcion = parseInt(await preguntar("Estado ([1] Pendiente / [2] En curso / [3] Terminada / [4] Cancelada):"), 10);
        }

        switch(opcion)
        {
            case 1:
                return "Pendiente";
            case 2:
                return "En curso";
            case 3:
                return "Terminada";
            case 4:
                return "Cancelada";   
        }
}


async function mostrarTareas(filtro)
{
    let verTareas = listaDeTareas;
    if(listaDeTareas.length === 0)
    {
        console.log("ERROR. Debe agregar al menos una tarea. \n");
    }
    else
    {
        if(filtro === 1)
        {
            console.log("Estas son todas tus tareas.")
            verTareas.forEach(tarea => 
            {
                console.log(`${tarea.Id} ${tarea.Titulo}\n`); 
            });

            await verTareaEspecifica();
        }
        else
        {
            console.log("Estas son todas tus tareas.")

            verTareas = listaDeTareas.filter(tarea => tarea.Estado === filtro);

            verTareas.forEach(tarea => 
            {
                console.log(`${tarea.Id} ${tarea.Titulo}\n\n`);
            });
            await verTareaEspecifica();
        } 
    }
}

async function verTareaEspecifica()
{
    let idIngresado, opcion;

    console.log(`
            ¿Deseas ver los detalles de alguna?
            Introduce el numero para verla o 0 para volver.
            `);

                idIngresado = parseInt(await preguntar("Numero: "),10);
                    if(idIngresado === 0)
                    {
                        return;
                    }else
                    {

                            let tareaElegida = listaDeTareas.find(tarea =>Number(tarea.Id) === idIngresado);

                            while(!tareaElegida)
                            {
                                console.log("ERROR. Ese numero no existe, vuelva a intentarlo: \n");
                                idIngresado = parseInt(await preguntar("Numero: "),10);
                                if(idIngresado === 0)
                                {
                                    return;
                                }
                                
                                tareaElegida = listaDeTareas.find(tarea =>Number(tarea.Id) === idIngresado);
                            }

                            console.log('Esta es la tarea que elegiste.\n');

                            console.log(tareaElegida.Titulo),"\n";
                            console.log(tareaElegida.Descripcion, "\n");
                            console.log("Estado: ", tareaElegida.Estado, "\n");
                            console.log("Dificultad: ", tareaElegida.Dificultad, "\n");
                            console.log("Vencimiento: ", tareaElegida.Vencimiento, "\n");
                            console.log("Creacion: ", tareaElegida.Fecha, "\n\n");

                            console.log("Si deseas editarla, presiona 1, o presiona 0 para volver.\n");

                            opcion = parseInt(await preguntar("Ingrese una opcion:"),10);
                                while(Number.isNaN(opcion) || opcion<0 || opcion>1)
                                {
                                    console.log("ERROR. Esa opcion no existe, vuelva a intentarlo: \n");
                                    opcion = parseInt(await preguntar("Ingrese una opcion:"),10);
                                }
                            if(opcion === 0)
                            {
                                return;
                            }
                            else
                            {
                                await modificarTarea(tareaElegida.Titulo, tareaElegida.Id);
                            }

                    }

                    

}


async function modificarTarea(tituloTarea, idTarea){

    let op=0;
    do
    {

        console.log('Estas editando la tarea ', tituloTarea);
        
        console.log(`
            ===================================
            ¿Que deseas modificar?
            [1] Descripcion.
            [2] Estado ([1] Pendiente / [2] En curso / [3] Terminada / [4] Cancelada).
            [3] Dificultad [1] Fácil [2] Medio [3] Difícil.
            [4] Vencimiento.
            [0] Salir.

            Nota: si deseas dejar en blanco un atributo, escribe un espacio y presiona Enter.
            ===================================`);

            op = parseInt(await preguntar("Ingrese una opcion:"), 10);

            while(Number.isNaN(op) || op<0 || op>5)
            {
                console.log("ERROR. Opcion incorrecta, vuelva a intentarlo: \n");
                op = parseInt(await preguntar("Ingrese la opción: "), 10);

            }

            let tareaEditada = listaDeTareas.find( tarea => Number(tarea.Id) === idTarea);

            switch(op)
            {

                case 1:

                    tareaEditada.Descripcion = await preguntar("Ingrese la descripcion: ");
                    console.log('¡✅ Datos guardados!.');
                break;
                case 2:

                    tareaEditada.Estado = await seleccionarEstado();
                    console.log('¡✅ Datos guardados!.');
                break;
                case 3:

                    tareaEditada.Dificultad = await seleccionarDificultad();
                    console.log('¡✅ Datos guardados!.');
                break;
                case 4:

                    tareaEditada.Vencimiento = parseInt(await preguntar("Ingrese el vencimiento DD/MM/AAAA:"),10);
                    console.log('¡✅ Datos guardados!.');

                break;
            }
    }while(op!=0);

}

async function buscarTarea() {

    let tituloBuscado;

    if(listaDeTareas.length === 0)
    {
        console.log("ERROR. Debe ingresar al menos una tarea. \n");
        return;
    }
    else
    {

        tituloBuscado = await preguntar("Introduce el titulo de una Tarea para buscarla:")
        
        let tareaBuscada = listaDeTareas.find(tarea => String(tarea.Titulo) === tituloBuscado);

        while(!tareaBuscada)
        {
            console.log("No hay tareas relacionadas con la busqueda. Vuelva a intentarlo");
            tituloBuscado = await preguntar("Introduce el titulo de una Tarea para buscarla:");
            tareaBuscada = listaDeTareas.find(tarea => String(tarea.Titulo) === tituloBuscado);
        }

        console.log("Estas son las tareas relacionadas: \n\n");

        console.log(`${tareaBuscada.Id} ${tareaBuscada.Titulo} \n\n`);
        
        await verTareaEspecifica();
    }

}

module.exports = { agregarTarea, mostrarTareas, buscarTarea};

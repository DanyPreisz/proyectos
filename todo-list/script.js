// Esperamos a que todo el DOM esté completamente cargado antes de ejecutar el código
document.addEventListener('DOMContentLoaded', () => {
  
    // Obtenemos referencias a los elementos del DOM que vamos a usar frecuentemente
    const taskInput       = document.getElementById('taskInput');          // Input donde se escribe la tarea
    const addBtn          = document.getElementById('addBtn');             // Botón "Agregar"
    const taskList        = document.getElementById('taskList');           // <ul> que contiene todas las tareas
    const clearCompletedBtn = document.getElementById('clearCompletedBtn'); // Botón "Borrar completadas"
  
    // =============================================================
    // Inicialización: cargar las tareas guardadas al abrir la página
    // =============================================================
    loadTasks();
  
    // =============================================================
    // Eventos principales
    // =============================================================
  
    // Click en el botón "Agregar"
    addBtn.addEventListener('click', addTask);
  
    // Presionar Enter dentro del input → también agrega la tarea
    taskInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        addTask();
      }
    });
  
    // Click en "Borrar completadas"
    clearCompletedBtn.addEventListener('click', clearCompleted);
  
    // =============================================================
    // Funciones principales
    // =============================================================
  
    /**
     * Carga las tareas guardadas en localStorage y las muestra en la lista
     */
    function loadTasks() {
      // Intentamos obtener el array de tareas guardado (o [] si no existe)
      const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
      
      // Por cada tarea guardada, creamos su elemento visual
      tasks.forEach(task => {
        createTaskElement(task.text, task.completed);
      });
    }
  
    /**
     * Guarda el estado actual de todas las tareas en localStorage
     * Se llama cada vez que se agrega, elimina, completa o descompleta una tarea
     */
    function saveTasks() {
      const tasks = [];
      
      // Recorremos todos los <li> actuales en la lista
      taskList.querySelectorAll('li').forEach(li => {
        tasks.push({
          text: li.querySelector('.task-text').textContent,      // El texto de la tarea
          completed: li.classList.contains('completed')          // Si está tachada/completada
        });
      });
      
      // Guardamos como JSON en localStorage
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  
    /**
     * Crea un elemento <li> para una tarea y lo agrega a la lista
     * @param {string} text - El texto de la tarea
     * @param {boolean} completed - Si ya estaba completada (true/false)
     */
    function createTaskElement(text, completed = false) {
      // Creamos el <li>
      const li = document.createElement('li');
      if (completed) li.classList.add('completed'); // Aplicamos clase si ya estaba completada
  
      // Estructura HTML interna del <li>
      li.innerHTML = `
        <input type="checkbox" ${completed ? 'checked' : ''} class="task-checkbox">
        <span class="task-text">${text}</span>
        <button class="delete-btn">×</button>
      `;
  
      // =============================================================
      // Eventos dentro de cada tarea (checkbox y botón eliminar)
      // =============================================================
  
      // Checkbox: marcar/desmarcar completado
      const checkbox = li.querySelector('.task-checkbox');
      checkbox.addEventListener('change', function() {
        // Alternamos la clase 'completed' según el estado del checkbox
        li.classList.toggle('completed', this.checked);
        // Guardamos el nuevo estado
        saveTasks();
      });
  
      // Botón × : eliminar tarea
      li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();           // Quitamos el <li> del DOM
        saveTasks();           // Actualizamos localStorage
      });
  
      // Agregamos la tarea a la lista visible
      taskList.appendChild(li);
      
      // Guardamos inmediatamente después de agregar
      saveTasks();
    }
  
    /**
     * Función principal para agregar una nueva tarea
     * Se llama desde el botón y desde Enter
     */
    function addTask() {
      // Obtenemos y limpiamos el texto escrito
      const text = taskInput.value.trim();
      
      // No hacemos nada si está vacío
      if (text === '') return;
  
      // Creamos la tarea (sin completado por defecto)
      createTaskElement(text);
      
      // Limpiamos el input y volvemos a enfocarlo (mejora UX)
      taskInput.value = '';
      taskInput.focus();
    }
  
    /**
     * Elimina todas las tareas que tienen la clase 'completed'
     */
    function clearCompleted() {
      // Seleccionamos y removemos todos los <li> con clase completed
      taskList.querySelectorAll('li.completed').forEach(li => {
        li.remove();
      });
      
      // Actualizamos el almacenamiento
      saveTasks();
    }
    
  }); // Fin del evento DOMContentLoaded


  
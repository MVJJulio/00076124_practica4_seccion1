function recordatorio() {
    const dia = document.getElementById("input").value.toLowerCase();
    const resultado = document.getElementById("resultado");
  
    let mensaje = "";
  
    switch (dia) {
      case "lunes":
        mensaje = "Debo atender a un cliente específico.";
        break;
      case "martes":
        mensaje = "Debo visitar una agencia fuera de la ciudad.";
        break;
      case "miércoles":
      case "miercoles":
        mensaje = "Debo llevar a tu hija al ballet.";
        break;
      case "jueves":
        mensaje = "Debo priorizar entregas de desarrollo.";
        break;
      case "viernes":
        mensaje = "Debo atender problemas de manera remota.";
        break;
      case "sábado":
      case "sabado":
        mensaje = "Debes hacer lo que mi esposa quiera.";
        break;
      default:
        mensaje = "Ese día no tiene actividad asignada. 🎉";
    }
  
    resultado.innerHTML = `<p><strong>${dia}:</strong> ${mensaje}</p>`;
  }
  
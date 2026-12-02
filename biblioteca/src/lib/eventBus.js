// Observer: quem dispara a ação não conhece quem escuta
const listeners = [];

/**
 * Inscreve uma função para receber os avisos.
 * Devolve uma função que cancela a inscrição.
 */
export function subscribe(listener) {
  listeners.push(listener);
  return () => {
    const index = listeners.indexOf(listener);
    if (index !== -1) listeners.splice(index, 1);
  };
}

/**
 * Avisa todas as funções inscritas.
 */
export function emit(message) {
  listeners.forEach((listener) => listener(message));
}
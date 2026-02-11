import { defineStore } from "pinia";
import { ref } from "vue";

export const useCompromissoStore = defineStore('compromisso', () => {
    const compromissos = ref([]);

    function adicionarCompromisso(titulo, data, tipo, status) {
        const compromisso = {
            titulo,
            data,
            tipo,
            status
        };
        compromissos.value.push(compromisso);
    }

    function removerCompromisso(index) {
        compromissos.value.splice(index, 1);
    }

    function removerCompromisso(index) {
        compromissos.value.splice(index, 1);
    }

    return {
        compromissos,
        adicionarCompromisso,
        removerCompromisso
    };

})
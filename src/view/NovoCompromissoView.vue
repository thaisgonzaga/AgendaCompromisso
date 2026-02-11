<script setup>
import { useCompromissoStore } from '@/stores/useCompromissoStore';
import { useRouter } from 'vue-router';
import { ref } from 'vue';
import { dataAtualFormatada } from '@/utils/data';

const router = useRouter();
const compromissoStore = useCompromissoStore();

const titulo = ref('');
const data = ref(dataAtualFormatada());
const tipo = ref('pessoal');
const status = ref('pendente');

function salvarCompromisso() {
  if (!titulo.value.trim()) {
    alert('O título é obrigatório');
    return;
  }

  if (!data.value) {
    alert('A data é obrigatória');
    return;
  }

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const [y, m, d] = data.value.split('-');
  const dataSelecionada = new Date(Number(y), Number(m) - 1, Number(d));
  dataSelecionada.setHours(0, 0, 0, 0);

  if (dataSelecionada.getTime() < hoje.getTime()) {
    alert('A data não pode ser no passado');
    return;
  }

  compromissoStore.adicionarCompromisso(titulo.value, data.value, tipo.value, status.value);
  titulo.value = '';
  data.value = dataAtualFormatada();
  tipo.value = 'pessoal';
  status.value = 'pendente';
  router.push('/');
}
</script>

<template>
  <div class="page">
    <div class="card">
      <h1>
        <font-awesome-icon icon="calendar-plus" />
        Novo Compromisso
      </h1>

      <form class="form" @submit.prevent="salvarCompromisso">

        <div class="input-group">
          <font-awesome-icon icon="pen" />
          <label for="titulo">Título:</label>
          <input id="titulo" placeholder="Consulta médica" v-model="titulo" />
        </div>

        <div class="input-group">
          <font-awesome-icon icon="calendar-days" />
          <label for="data">Data:</label>
          <input id="data" type="date" v-model="data" />
        </div>

        <div class="input-group select-group">
          <font-awesome-icon icon="layer-group" />
          <label for="tipo">Tipo:</label>

          <select name="tipo" v-model="tipo">
            <option value="pessoal">Pessoal</option>
            <option value="trabalho">Trabalho</option>
            <option value="estudo">Estudo</option>
          </select>

          <font-awesome-icon icon="chevron-down" class="arrow" />
        </div>

        <div class="input-group select-group">
          <font-awesome-icon icon="circle-check" />
          <label for="status">Status:</label>

          <select name="status" v-model="status">
            <option value="pendente">Pendente</option>
            <option value="concluido">Concluído</option>
          </select>

          <font-awesome-icon icon="chevron-down" class="arrow" />
        </div>

        <button type="submit" class="btn">
          Salvar
        </button>
      </form>
    </div>
  </div>
</template>


<style scoped>
* {
  font-family: Arial, Helvetica, sans-serif;
}

.page {
    min-height: 80vh;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding-top: 40px;
}


.card {
  background: #ffffff;
  padding: 32px;
  border-radius: 20px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
}

.card h1 {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.4rem;
  margin-bottom: 24px;
  color: #1e293b;
}

.card h1 i {
  color: #6366f1;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.input-group {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f8fafc;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
}

.input-group i {
  color: #64748b;
  font-size: 1rem;
  min-width: 18px;
}

.input-group input,
.input-group select {
  border: none;
  outline: none;
  background: transparent;
  width: 100%;
  font-size: 0.95rem;
  color: #1e293b;
  appearance: none;
}

.input-group select {
  cursor: pointer;
}

.input-group:focus-within {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

.btn {
  margin-top: 10px;
  padding: 12px;
  border: none;
  border-radius: 14px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  color: #ffffff;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4);
}
</style>
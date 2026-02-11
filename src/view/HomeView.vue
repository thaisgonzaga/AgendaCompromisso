<script setup>
import { useCompromissoStore } from '@/stores/useCompromissoStore';
import { dataBrasileiraFormatada } from '@/utils/data';

const compromissoStore = useCompromissoStore();

function removerCompromisso(index) {
    compromissoStore.removerCompromisso(index);
}
</script>

<template>
    <div class="page">
        <div class="card">
            <h1 class="title">
                <font-awesome-icon icon="calendar-days" />
                Compromissos
            </h1>

            <div v-if="compromissoStore.compromissos.length === 0" class="empty">
                <font-awesome-icon icon="calendar-xmark" />
                <p>Nenhum compromisso cadastrado</p>
            </div>

            <div v-for="(compromisso, index) in compromissoStore.compromissos" :key="index" class="item">
                <div class="item-header">
                    <div class="title-date">
                        <h2>{{ compromisso.titulo }}</h2>

                        <span class="data">
                            <font-awesome-icon icon="calendar-days" />
                            {{ dataBrasileiraFormatada(compromisso.data) }}
                        </span>
                    </div>

                    <button class="icon-btn remove" @click="removerCompromisso(index)" title="Remover compromisso">
                        <font-awesome-icon icon="trash" />
                    </button>
                </div>


                <div class="badges">
                    <span :class="['badge', compromisso.tipo]">
                        <font-awesome-icon icon="layer-group" />
                        {{ compromisso.tipo }}
                    </span>

                    <span :class="[
                        'badge',
                        compromisso.status === 'concluido'
                            ? 'concluido'
                            : 'pendente'
                    ]">
                        <font-awesome-icon icon="circle-check" />
                        {{ compromisso.status }}
                    </span>
                </div>
            </div>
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
    max-width: 520px;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
}

.title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 1.4rem;
    margin-bottom: 24px;
    color: #1e293b;
}

.title svg {
    color: #6366f1;
}

.item {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    padding: 16px;
    margin-bottom: 14px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.item-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.item-header h2 {
    font-size: 1rem;
    color: #1e293b;
}

.item-info span {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.85rem;
    color: #64748b;
}

.badges {
    display: flex;
    gap: 8px;
}

.badge {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 10px;
    font-size: 0.75rem;
    border-radius: 999px;
    font-weight: 500;
}

.badge.pessoal {
  background: #e0f2fe;
  color: #0369a1;
}

.badge.trabalho {
  background: #ede9fe;
  color: #6d28d9;
}

.badge.estudo {
  background: #f1caf5;
  color: #764c77;
}

.badge.pendente {
  background: #fef3c7;
  color: #92400e;
}

.badge.concluido {
  background: #dcfce7;
  color: #166534;
}


.icon-btn {
    border: none;
    background: #ffffff;
    border-radius: 10px;
    padding: 8px;
    cursor: pointer;
    transition: 0.2s ease;
}

.icon-btn.remove {
    color: #dc2626;
}

.icon-btn:hover {
    background: #e2e8f0;
}

.empty {
    text-align: center;
    color: #64748b;
    padding: 30px 0;
}

.empty svg {
    font-size: 2rem;
    margin-bottom: 10px;
}
</style>
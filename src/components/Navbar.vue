<template>
    <nav class="navbar">
        <router-link to="/" class="link" active-class="ativo">
            Home
        </router-link>

        <router-link to="/novo-compromisso" class="link" active-class="ativo">
            Novo Compromisso
        </router-link>
    </nav>
</template>

<script setup>
</script>

<style scoped>
.navbar {
    display: flex;
    gap: 12px;
    padding: 12px 20px;
    background: #f8fafc;
    border-radius: 16px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
    width: fit-content;
    margin: 20px auto;
}

.link {
    text-decoration: none;
    padding: 10px 18px;
    border-radius: 12px;
    font-weight: 500;
    color: #475569;
    background: transparent;
    transition: all 0.3s ease;
}

.link:hover {
    background: #e2e8f0;
    color: #1e293b;
}

.ativo {
    background: linear-gradient(135deg, #6366f1, #4f46e5);
    color: #ffffff;
    box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);
}
</style>
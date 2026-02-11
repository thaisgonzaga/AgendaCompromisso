export function dataAtualFormatada() {
    const hoje = new Date()
    return hoje.toISOString().slice(0, 10);
}

export function dataBrasileiraFormatada(data){
    const dataFormatada = new Date(data).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
    return dataFormatada;
}
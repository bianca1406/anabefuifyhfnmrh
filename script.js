
function gerarMentoria() {

    const nome = document.getElementById("nome").value;
    const interesses = document.getElementById("interesses").value;
    const habilidades = document.getElementById("habilidades").value;
    const objetivo = document.getElementById("objetivo").value;

    const resultado = document.getElementById("resultado");

    if (!nome || !interesses || !habilidades || !objetivo) {
        resultado.innerHTML =
            "<h3>Ops!</h3><p>Preencha todos os campos para receber sua orientação.</p>";
        return;
    }

    const texto = interesses.toLowerCase();

    let carreira = "";
    let cursos = "";

    if (texto.includes("tecnologia") ||
        texto.includes("programação") ||
        texto.includes("computador")) {

        carreira = "Desenvolvedor de Software, Analista de Sistemas ou Cientista de Dados.";
        cursos = "Lógica de Programação, JavaScript, Python e Banco de Dados.";

    } else if (texto.includes("saúde") ||
               texto.includes("medicina")) {

        carreira = "Enfermagem, Medicina, Fisioterapia ou Nutrição.";
        cursos = "Primeiros Socorros, Biologia e formação na área da saúde.";

    } else if (texto.includes("educação") ||
               texto.includes("ensino")) {

        carreira = "Professor, Pedagogo ou Coordenador Educacional.";
        cursos = "Pedagogia, Licenciaturas e Psicologia da Educação.";

    } else if (texto.includes("arte") ||
               texto.includes("design")) {

        carreira = "Designer Gráfico, Ilustrador ou Diretor de Arte.";
        cursos = "Design Gráfico, UX/UI e Ferramentas de Edição.";

    } else if (texto.includes("negócios") ||
               texto.includes("empreendedorismo")) {

        carreira = "Empreendedor, Administrador ou Analista de Negócios.";
        cursos = "Administração, Marketing e Gestão Financeira.";

    } else {

        carreira = "Analista, Assistente ou Especialista na área dos seus interesses.";
        cursos = "Comunicação, Informática, Gestão e cursos relacionados aos seus interesses.";
    }

    resultado.innerHTML = `
        <h3>Olá, ${nome}! 👋</h3>

        <p><strong>Seus interesses:</strong> ${interesses}</p>

        <p><strong>Suas habilidades:</strong> ${habilidades}</p>

        <p><strong>Seu objetivo:</strong> ${objetivo}</p>

        <h3>🎯 Carreiras recomendadas</h3>
        <p>${carreira}</p>

        <h3>📚 O que estudar?</h3>
        <p>${cursos}</p>

        <h3>💡 Conselho do mentor</h3>
        <p>
            Desenvolva suas habilidades, busque experiências práticas
            e mantenha-se atualizado. Seu futuro profissional começa
            com pequenos passos!
        </p>
    `;
}

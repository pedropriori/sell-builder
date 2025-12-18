# Guia de Configuração - Google Places API

Para habilitar a busca robusta de leads (Smart Prospecting) com dados do Google, siga estes passos:

1. **Acesse o Google Cloud Console**:
   - Entre em [console.cloud.google.com](https://console.cloud.google.com/).

2. **Crie um Novo Projeto**:
   - Clique no seletor de projetos (topo esquerdo) -> "Novo Projeto".
   - Nomeie como "Sell Builder" ou similar.

3. **Ative a API**:
   - No menu lateral, vá em **APIs e Serviços** -> **Biblioteca**.
   - Pesquise por **"Places API (New)"**.
     - *Nota: Selecione a versão "New" ou apenas "Places API" e certifique-se de que suporta "Text Search".*
   - Clique em **Ativar**.

4. **Crie uma Credencial (API Key)**:
   - Vá em **APIs e Serviços** -> **Credenciais**.
   - Clique em **+ Criar Credenciais** -> **Chave de API**.
   - Copie a chave gerada (ex: `AIzaSy...`).

5. **Configure no Projeto**:
   - Abra o arquivo `.env` na raiz do seu projeto.
   - Adicione a linha:
     ```
     GOOGLE_PLACES_API_KEY=SuaChaveAqui
     ```

6. **(Opcional mas Recomendado) Restrições**:
   - Na tela de credenciais do Google, edite sua chave.
   - Em "Restrições de API", selecione apenas "Places API".
   - Isso aumenta a segurança.

Agora o sistema usará o Google como fonte principal de dados!

# 🚀 Guia de Deploy - GitHub Pages

Este guia vai te ajudar a fazer upload do projeto para o GitHub e fazer o deploy usando GitHub Pages (gratuito!).

## 📋 Pré-requisitos

1. Conta no GitHub (crie em: https://github.com/signup)
2. Git instalado no seu computador (baixe em: https://git-scm.com/downloads)

## 🔧 Passo 1: Instalar Git (se ainda não tiver)

1. Baixe o Git em: https://git-scm.com/downloads
2. Instale seguindo o assistente
3. Abra o PowerShell ou Terminal e verifique se está instalado:
   ```bash
   git --version
   ```

## 📦 Passo 2: Criar Repositório no GitHub

1. Acesse https://github.com e faça login
2. Clique no botão **"+"** no canto superior direito
3. Selecione **"New repository"**
4. Preencha:
   - **Repository name**: `LandingPage-CrochetWorld` (ou outro nome)
   - **Description**: "Landing page para catálogo de crochê"
   - Marque **"Public"** (importante para GitHub Pages gratuito)
   - **NÃO** marque "Add a README file" (já temos um)
5. Clique em **"Create repository"**

## 💻 Passo 3: Preparar o Projeto Localmente

Abra o PowerShell ou Terminal na pasta do projeto e execute:

### 3.1 Inicializar Git (se ainda não foi feito)
```bash
git init
```

### 3.2 Adicionar todos os arquivos
```bash
git add .
```

### 3.3 Fazer o primeiro commit
```bash
git commit -m "Primeiro commit: Landing page Crochet World"
```

### 3.4 Conectar com o repositório do GitHub
```bash
git remote add origin https://github.com/SEU-USUARIO/LandingPage-CrochetWorld.git
```
⚠️ **Substitua `SEU-USUARIO` pelo seu nome de usuário do GitHub!**

### 3.5 Enviar para o GitHub
```bash
git branch -M main
git push -u origin main
```

Você será solicitado a fazer login no GitHub. Siga as instruções.

## 🌐 Passo 4: Ativar GitHub Pages

1. No GitHub, vá para o seu repositório
2. Clique em **"Settings"** (Configurações)
3. No menu lateral, clique em **"Pages"**
4. Em **"Source"**, selecione:
   - Branch: **`main`**
   - Folder: **`/ (root)`**
5. Clique em **"Save"**

## ✅ Passo 5: Acessar seu Site

Após alguns minutos, seu site estará disponível em:
```
https://SEU-USUARIO.github.io/LandingPage-CrochetWorld/
```

⚠️ **Substitua `SEU-USUARIO` pelo seu nome de usuário do GitHub!**

## 🔄 Atualizar o Site (quando fizer mudanças)

Sempre que fizer alterações no código, execute:

```bash
git add .
git commit -m "Descrição das mudanças"
git push
```

O GitHub Pages atualiza automaticamente em alguns minutos!

## 🛠️ Solução de Problemas

### Erro: "fatal: not a git repository"
Execute primeiro: `git init`

### Erro: "remote origin already exists"
Execute: `git remote remove origin` e depois o passo 3.4 novamente

### Site não aparece
- Aguarde 5-10 minutos (primeira vez demora mais)
- Verifique se o repositório é **Public**
- Verifique se o arquivo `index.html` está na raiz do repositório

### Mudanças não aparecem
- Aguarde alguns minutos
- Limpe o cache do navegador (Ctrl+F5)
- Verifique se fez `git push` corretamente

## 📱 Alternativas de Deploy

Se preferir outras opções:

### Netlify (Recomendado - Mais fácil)
1. Acesse: https://netlify.com
2. Arraste a pasta do projeto para a área de deploy
3. Pronto! Site online em segundos

### Vercel
1. Acesse: https://vercel.com
2. Conecte com GitHub
3. Selecione o repositório
4. Deploy automático!

---

**Dúvidas?** Consulte a documentação do GitHub Pages: https://docs.github.com/pages

# 🔧 Solução do Erro: Repository not found

## ❌ O Problema

O erro `repository 'https://github.com/CDG-Lebar/LandingPage-CrochetWorld.git/' not found` acontece porque:

**O repositório ainda não foi criado no GitHub!**

Você configurou o Git localmente, mas precisa criar o repositório no GitHub primeiro.

## ✅ Solução Passo a Passo

### 1️⃣ Criar o Repositório no GitHub

1. Acesse: https://github.com/new
2. Faça login na sua conta (CDG-Lebar)
3. Preencha:
   - **Repository name**: `LandingPage-CrochetWorld`
   - **Description**: "Landing page para catálogo de crochê"
   - Marque **"Public"** (importante!)
   - **NÃO marque** "Add a README file"
   - **NÃO marque** "Add .gitignore"
   - **NÃO marque** "Choose a license"
4. Clique em **"Create repository"**

### 2️⃣ Depois de Criar, Execute Novamente

No PowerShell, execute:

```bash
git push -u origin main
```

Se pedir autenticação:
- Use seu **token de acesso pessoal** (não a senha)
- Ou configure SSH (mais seguro)

### 3️⃣ Se Pedir Autenticação

O GitHub não aceita mais senhas. Você precisa de um **Personal Access Token**:

1. Acesse: https://github.com/settings/tokens
2. Clique em **"Generate new token"** → **"Generate new token (classic)"**
3. Dê um nome: "LandingPage-CrochetWorld"
4. Marque a opção **"repo"** (todas as permissões de repositório)
5. Clique em **"Generate token"**
6. **COPIE O TOKEN** (você só verá uma vez!)
7. Quando o Git pedir senha, cole o token no lugar da senha

## 🚀 Alternativa Mais Rápida: Netlify

Se quiser evitar toda essa configuração:

1. Acesse: https://app.netlify.com/drop
2. Arraste a pasta do projeto
3. Pronto! Site online em segundos

## 📝 Verificar se o Repositório Existe

Acesse: https://github.com/CDG-Lebar/LandingPage-CrochetWorld

Se aparecer "404 - Not Found", o repositório não existe ainda.

---

**Resumo**: Crie o repositório no GitHub primeiro, depois faça o push!

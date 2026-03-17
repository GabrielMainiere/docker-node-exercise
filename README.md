# Exercício Docker

## Instruções

Neste exercício você deverá criar uma imagem Docker capaz de executar uma aplicação em Node, utilizando recursos vistos em aula. O objetivo é praticar a criação de imagens reproduzíveis e configuráveis, conforme discutido na aula de Docker.

## Objetivo

Criar um container que execute uma aplicação Node.js que:

- Rode na porta 3000
- Receba um argumento no docker run
- Use ENV para definir o modo da aplicação
- Use ARG no build para definir o modo padrão
- Grave logs em um volume
- Use entrypoint.sh
- Exponha porta
- Use CMD + ENTRYPOINT corretamente

A resposta da aplicação deve ser:

Olá <nome_passado_no_argumento>
Modo: <valor_do_env>

## Estrutura do projeto

```text
docker-node/
 ├─ Dockerfile
 ├─ entrypoint.sh
 ├─ package.json
 ├─ index.js
 └─ logs/
```

A pasta logs deverá ser usada como volume.

## Criar entrypoint.sh

Criar:

entrypoint.sh

O script deve:

- Receber argumento do docker run
- Definir variável NOME
- Se não houver argumento → visitante
- Executar o comando do CMD usando exec

## Comportamento esperado

```bash
docker run imagem Maria
```

define

NOME=Maria

## Exemplo

Executar com volume e porta:

```bash
docker run -p 3000:3000 -v $(pwd)/logs:/logs node-exercicio
```

Executar passando argumento:

```bash
docker run -p 3000:3000 -v $(pwd)/logs:/logs node-exercicio Carlos
```

Abrir no navegador:

http://localhost:3000

Saída esperada:

Olá Carlos
Modo: dev

const express = require("express")
const fs = require("fs")

const PORT = 3000
const LOG_FILE = "/logs/app.log"
const app = express()

function writeLog(message) {
  fs.appendFile(
    LOG_FILE,
    `${new Date().toISOString()} ${message}\n`,
    (error) => {
      if (error) {
        console.error("Erro ao gravar log:", error.message)
      }
    },
  )
}

app.get("/", (req, res) => {
  const nome = process.env.NOME || "visitante"
  const modo = process.env.MODO || "dev"

  const response = `Ol\u00e1 ${nome}\nModo: ${modo}`

  writeLog(
    `Requisicao: ${req.method} ${req.url} - Nome: ${nome} - Modo: ${modo}`,
  )

  res.type("text/plain; charset=utf-8")
  res.send(response)
})

app.listen(PORT, () => {
  console.log(`Servidor escutando na porta ${PORT}`)
})

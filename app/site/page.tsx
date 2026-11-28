"use client"

import { useState } from "react"
import data from "../product.json"

export default function Page() {
  const [text, setText] = useState("")
  const [izbrannoe, setIzbrannoe] = useState<any[]>([])
  const [showDesc, setShowDesc] = useState<any>(null)

  let spisoк = []
  for (let i = 0; i < data.length; i++) {
    if (data[i].name.toLowerCase().startsWith(text.toLowerCase())) {
      spisoк.push(data[i])
    }
  }

  function addIzbr(id: any) {
    let est = false
    for (let i = 0; i < izbrannoe.length; i++) {
      if (izbrannoe[i] == id) {
        est = true
      }
    }

    if (est == true) {
      let noviy = []
      for (let i = 0; i < izbrannoe.length; i++) {
        if (izbrannoe[i] != id) {
          noviy.push(izbrannoe[i])
        }
      }
      setIzbrannoe(noviy)
    } else {
      setIzbrannoe([...izbrannoe, id])
    }
  }

  function clickDesc(id: any) {
    if (showDesc == id) {
      setShowDesc(null)
    } else {
      setShowDesc(id)
    }
  }

  return (
    <div>
      <h2>Ларп сторейдж мой</h2>

      <p>Поиск...:</p>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="введите название"
      />

      <br />
      <br />

      <div>
        <b>Избранное (id): </b>
        {izbrannoe.length == 0 ? "пусто" : izbrannoe.join(", ")}
      </div>

      <hr />

      {spisoк.map((tovar) => (
        <div key={tovar.id}>
          <p>
            <b>{tovar.name}</b> | Цена: {tovar.price} руб. (id: {tovar.id})
          </p>

          <button onClick={() => addIzbr(tovar.id)}>
            {izbrannoe.includes(tovar.id) ? "Убрать" : "В избранное"}
          </button>

          {" "}

          <button onClick={() => clickDesc(tovar.id)}>
            Описание
          </button>

          {showDesc == tovar.id && (
            <p style={{ color: "gray" }}>
              Описание: {tovar.desc}
            </p>
          )}

          <hr />
        </div>
      ))}
    </div>
  )
}

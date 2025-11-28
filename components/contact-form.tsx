"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface ContactFormProps {
  onAddContact: (name: string, phone: string) => void
}

export default function ContactForm({ onAddContact }: ContactFormProps) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!name.trim()) {
      setError("Пожалуйста, введите имя")
      return
    }

    if (!phone.trim()) {
      setError("Пожалуйста, введите номер телефона")
      return
    }

    const phoneRegex = /^[\d\s\-+$$$$]+$/
    if (!phoneRegex.test(phone)) {
      setError("Пожалуйста, введите корректный номер телефона")
      return
    }

    onAddContact(name, phone)
    setName("")
    setPhone("")
  }

  return (
    <div className="bg-card rounded-lg shadow-lg border border-border/30 p-6 sticky top-8">
      <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
        <span className="text-2xl">➕</span> Добавить контакт
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Имя и Фамилия</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Например: Иван Петров"
            className="w-full px-4 py-2 rounded-lg bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-card text-foreground placeholder-muted-foreground transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Номер телефона</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Например: +7 (999) 999-99-99"
            className="w-full px-4 py-2 rounded-lg bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-card text-foreground placeholder-muted-foreground transition-all"
          />
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm">
            ⚠️ {error}
          </div>
        )}

        <Button
          type="submit"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2 rounded-lg transition-colors"
        >
          Добавить
        </Button>
      </form>
    </div>
  )
}

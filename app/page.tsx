"use client"

import { useState, useEffect } from "react"
import ContactForm from "@/components/contact-form"
import ContactsList from "@/components/contacts-list"
import Header from "@/components/header"

interface Contact {
  id: string
  name: string
  phone: string
  createdAt: string
}

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const saved = localStorage.getItem("contacts")
    if (saved) {
      setContacts(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts))
  }, [contacts])

  const addContact = (name: string, phone: string) => {
    const newContact: Contact = {
      id: Date.now().toString(),
      name,
      phone,
      createdAt: new Date().toISOString(),
    }
    setContacts([newContact, ...contacts])
  }

  const deleteContact = (id: string) => {
    setContacts(contacts.filter((contact) => contact.id !== id))
  }

  const filteredContacts = contacts.filter(
    (contact) => contact.name.toLowerCase().includes(searchQuery.toLowerCase()) || contact.phone.includes(searchQuery),
  )

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background">
      <Header />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex flex-col gap-8">
            <ContactForm onAddContact={addContact} />
            <ContactsList
              contacts={filteredContacts}
              onDeleteContact={deleteContact}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              totalContacts={contacts.length}
            />
        </div>
      </div>
    </main>
  )
}

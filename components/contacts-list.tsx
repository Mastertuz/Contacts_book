"use client"

import { Button } from "@/components/ui/button"

interface Contact {
  id: string
  name: string
  phone: string
  createdAt: string
}

interface ContactsListProps {
  contacts: Contact[]
  onDeleteContact: (id: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  totalContacts: number
}

export default function ContactsList({
  contacts,
  onDeleteContact,
  searchQuery,
  onSearchChange,
  totalContacts,
}: ContactsListProps) {
  const handleCopyPhone = (phone: string) => {
    navigator.clipboard.writeText(phone)
  }

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-foreground">Ваши контакты</h2>
          <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground font-semibold text-sm">
            {totalContacts}
          </span>
        </div>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="🔍 Найти по имени или номеру..."
          className="w-full px-4 py-3 rounded-lg bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-card text-foreground placeholder-muted-foreground transition-all"
        />
      </div>

      <div className="space-y-3">
        {contacts.length === 0 ? (
          <div className="text-center py-12 bg-card rounded-lg border border-border/30">
            <p className="text-muted-foreground text-lg">
              {searchQuery ? "❌ Контакты не найдены" : "📭 Ваша книга контактов пуста"}
            </p>
            {!searchQuery && (
              <p className="text-muted-foreground text-sm mt-2">Добавьте первый контакт, используя форму слева</p>
            )}
          </div>
        ) : (
          contacts.map((contact) => (
            <div
              key={contact.id}
              className="bg-card rounded-lg border border-border/30 p-4 hover:shadow-md transition-all group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground text-lg truncate">{contact.name}</h3>
                  <p className="text-primary font-mono text-sm md:text-base mt-1 truncate">{contact.phone}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Добавлен: {new Date(contact.createdAt).toLocaleDateString("ru-RU")}
                  </p>
                </div>

                <div className="flex gap-2 flex-shrink-0">
                  <Button
                    onClick={() => handleCopyPhone(contact.phone)}
                    className="px-3 py-2 bg-accent/20 hover:bg-accent/30 text-accent-foreground font-medium text-sm rounded-lg transition-colors"
                    title="Копировать номер"
                  >
                    📋
                  </Button>
                  <Button
                    onClick={() => onDeleteContact(contact.id)}
                    className="px-3 py-2 bg-destructive/10 hover:bg-destructive/20 text-destructive font-medium text-sm rounded-lg transition-colors"
                    title="Удалить контакт"
                  >
                    🗑️
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

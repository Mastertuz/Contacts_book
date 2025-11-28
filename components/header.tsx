export default function Header() {
  return (
    <header className="bg-gradient-to-r from-primary via-primary to-accent border-b border-border/30">
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground tracking-tight">📇 Книга контактов</h1>
        <p className="text-primary-foreground/80 mt-2 text-sm md:text-base">
          Управляйте вашими контактами просто и удобно
        </p>
      </div>
    </header>
  )
}

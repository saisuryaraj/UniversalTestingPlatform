type Props = {
  title: string
  description: string
}

export function PlaceholderPage({ title, description }: Props) {
  return (
    <section className="page">
      <header className="page-header">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      <article className="panel">
        <p className="muted">This module is planned for a later roadmap phase.</p>
      </article>
    </section>
  )
}

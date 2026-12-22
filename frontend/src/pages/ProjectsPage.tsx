import { useEffect, useState, type FormEvent } from 'react'
import { api, type Project } from '../api/client'

export function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      setProjects(await api.listProjects())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load projects')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void load()
  }, [])

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim()) return
    try {
      await api.createProject({
        name: name.trim(),
        description: description.trim() || undefined,
      })
      setName('')
      setDescription('')
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create project')
    }
  }

  return (
    <section className="page">
      <header className="page-header">
        <h1>Projects</h1>
        <p>Create and manage testing projects (FR-006 – FR-010).</p>
      </header>

      <form className="panel form" onSubmit={onSubmit}>
        <h2>New project</h2>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>
          Description
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />
        </label>
        <button type="submit">Create project</button>
      </form>

      {error && <p className="error">{error}</p>}
      {loading && <p className="muted">Loading projects…</p>}

      {!loading && projects.length === 0 && !error && (
        <p className="muted">No projects yet. Create one to get started.</p>
      )}

      <div className="list">
        {projects.map((project) => (
          <article key={project.id} className="panel">
            <div className="row">
              <h3>{project.name}</h3>
              <span className="badge">{project.status}</span>
            </div>
            {project.description && <p>{project.description}</p>}
            <p className="muted mono">{project.id}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

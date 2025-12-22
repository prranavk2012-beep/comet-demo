import Link from 'next/link'

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Navigation */}
      <nav className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <h1 className="text-3xl font-bold text-primary">CleanTrack</h1>
        </div>
        <div className="flex items-center space-x-4">
          <Link
            href="/issues"
            className="px-4 py-2 text-primary hover:text-primary/80 transition-colors"
          >
            Issues
          </Link>
          <Link
            href="/login"
            className="px-4 py-2 text-primary hover:text-primary/80 transition-colors"
          >
            Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-to-br from-primary/10 to-secondary rounded-lg mb-12">
        <h2 className="text-5xl font-bold mb-6 text-foreground">
          Streamline Issue Management
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          CleanTrack is a modern full-stack application for tracking, managing, and resolving issues efficiently.
          Built with Next.js 14, PostgreSQL, and Prisma for optimal performance.
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            href="/dashboard"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Get Started
          </Link>
          <Link
            href="/docs"
            className="px-8 py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors"
          >
            Documentation
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="p-6 bg-card rounded-lg border">
          <h3 className="text-xl font-semibold mb-3 text-card-foreground">🔧 Issue Tracking</h3>
          <p className="text-card-foreground/70">
            Create, assign, and track issues with detailed status updates and priority management.
          </p>
        </div>
        <div className="p-6 bg-card rounded-lg border">
          <h3 className="text-xl font-semibold mb-3 text-card-foreground">📍 Route Management</h3>
          <p className="text-card-foreground/70">
            Map and manage route nodes for efficient field operations and location tracking.
          </p>
        </div>
        <div className="p-6 bg-card rounded-lg border">
          <h3 className="text-xl font-semibold mb-3 text-card-foreground">🔔 Notifications</h3>
          <p className="text-card-foreground/70">
            Stay updated with real-time notifications for status changes and assignments.
          </p>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="bg-muted p-8 rounded-lg">
        <h3 className="text-2xl font-semibold mb-6 text-center text-foreground">
          Technology Stack
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-4 bg-background rounded">
            <div className="font-semibold text-foreground">Next.js 14</div>
            <div className="text-sm text-muted-foreground">App Router</div>
          </div>
          <div className="p-4 bg-background rounded">
            <div className="font-semibold text-foreground">TypeScript</div>
            <div className="text-sm text-muted-foreground">Type Safety</div>
          </div>
          <div className="p-4 bg-background rounded">
            <div className="font-semibold text-foreground">PostgreSQL</div>
            <div className="text-sm text-muted-foreground">Database</div>
          </div>
          <div className="p-4 bg-background rounded">
            <div className="font-semibold text-foreground">Prisma</div>
            <div className="text-sm text-muted-foreground">ORM</div>
          </div>
        </div>
      </section>
    </div>
  )
}
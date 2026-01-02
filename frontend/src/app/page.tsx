'use client';

import { MapPin, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Report Issues. Improve Your Community.
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              CleanTrack makes it easy to report local problems, track their resolution, 
              and work with authorities to build better neighborhoods.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/issues/new"
                className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                Report an Issue
              </Link>
              <Link
                href="/issues"
                className="bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-800 transition-colors border border-primary-500"
              >
                Browse Issues
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <StatCard
              icon={<MapPin className="w-8 h-8 text-primary-600" />}
              label="Issues Reported"
              value="1,234"
            />
            <StatCard
              icon={<CheckCircle className="w-8 h-8 text-success-600" />}
              label="Issues Resolved"
              value="987"
              color="success"
            />
            <StatCard
              icon={<AlertTriangle className="w-8 h-8 text-warning-600" />}
              label="Pending Issues"
              value="247"
              color="warning"
            />
            <StatCard
              icon={<TrendingUp className="w-8 h-8 text-primary-600" />}
              label="Resolution Rate"
              value="80%"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            How CleanTrack Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <FeatureCard
              step={1}
              title="Report"
              description="Submit details about the issue you've spotted, including location, photos, and a description."
              icon={<MapPin className="w-10 h-10 text-primary-600" />}
            />
            <FeatureCard
              step={2}
              title="Track"
              description="Follow your issue's progress as it gets assigned, addressed, and resolved."
              icon={<TrendingUp className="w-10 h-10 text-primary-600" />}
            />
            <FeatureCard
              step={3}
              title="Engage"
              description="Upvote issues, leave comments, and collaborate with your community and local authorities."
              icon={<CheckCircle className="w-10 h-10 text-primary-600" />}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to make a difference?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of citizens who are working together to improve their communities.
            Every report counts.
          </p>
          <Link
            href="/issues/new"
            className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors inline-block"
          >
            Report Your First Issue
          </Link>
        </div>
      </section>
    </div>
  );
}

function StatCard({ icon, label, value, color = 'primary' }: { 
  icon: React.ReactNode, 
  label: string, 
  value: string,
  color?: 'primary' | 'success' | 'warning'
}) {
  return (
    <div className="text-center">
      <div className="flex justify-center mb-2">{icon}</div>
      <div className="text-3xl font-bold mb-1">{value}</div>
      <div className="text-gray-600">{label}</div>
    </div>
  );
}

function FeatureCard({ step, title, description, icon }: {
  step: number,
  title: string,
  description: string,
  icon: React.ReactNode
}) {
  return (
    <div className="card text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-600 font-bold text-xl mb-4">
        {step}
      </div>
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

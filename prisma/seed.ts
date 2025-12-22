import { PrismaClient, UserRole, IssueStatus, IssuePriority, NotificationType } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seed...')

  // Create admin user
  const adminPassword = await hash('admin123', 12)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@cleantrack.com' },
    update: {},
    create: {
      email: 'admin@cleantrack.com',
      password: adminPassword,
      name: 'Admin User',
      role: UserRole.ADMIN,
    },
  })
  console.log('✓ Created admin user:', admin.email)

  // Create regular user
  const userPassword = await hash('user123', 12)
  const user = await prisma.user.upsert({
    where: { email: 'user@cleantrack.com' },
    update: {},
    create: {
      email: 'user@cleantrack.com',
      password: userPassword,
      name: 'Regular User',
      role: UserRole.USER,
    },
  })
  console.log('✓ Created user:', user.email)

  // Create sample issues
  const issue1 = await prisma.issue.upsert({
    where: { id: 'sample-issue-1' },
    update: {},
    create: {
      id: 'sample-issue-1',
      title: 'Street Light Maintenance Needed',
      description: 'Several street lights on Main St are not functioning properly.',
      status: IssueStatus.OPEN,
      priority: IssuePriority.HIGH,
      reporterId: admin.id,
      assigneeId: user.id,
      location: 'Main St & 1st Ave',
    },
  })
  console.log('✓ Created sample issue:', issue1.title)

  const issue2 = await prisma.issue.upsert({
    where: { id: 'sample-issue-2' },
    update: {},
    create: {
      id: 'sample-issue-2',
      title: 'Pothole Repair Required',
      description: 'Large pothole on Oak Street causing traffic issues.',
      status: IssueStatus.IN_PROGRESS,
      priority: IssuePriority.MEDIUM,
      reporterId: user.id,
      location: 'Oak Street between 3rd and 4th Ave',
    },
  })
  console.log('✓ Created sample issue:', issue2.title)

  // Create status history
  await prisma.statusHistory.upsert({
    where: { id: 'status-1' },
    update: {},
    create: {
      id: 'status-1',
      issueId: issue1.id,
      userId: admin.id,
      fromStatus: null,
      toStatus: IssueStatus.OPEN,
      notes: 'Issue reported by community member',
    },
  })
  console.log('✓ Created status history entry')

  // Create notifications
  await prisma.notification.upsert({
    where: { id: 'notification-1' },
    update: {},
    create: {
      id: 'notification-1',
      userId: user.id,
      message: 'New issue assigned to you: Street Light Maintenance Needed',
      type: NotificationType.ASSIGNMENT,
    },
  })
  console.log('✓ Created notification')

  console.log('✅ Database seed completed successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error('❌ Error seeding database:', e)
    await prisma.$disconnect()
    process.exit(1)
  })
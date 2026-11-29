import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const organization = await prisma.organization.upsert({
    where: { id: 'org-orbit' },
    update: { name: 'Orbit Labs', plan: 'PRO' },
    create: { id: 'org-orbit', name: 'Orbit Labs', plan: 'PRO' },
  });

  const parv = await prisma.user.upsert({
    where: { email: 'parv@orbitlabs.example' },
    update: { name: 'Parv Patel' },
    create: { id: 'u-parv', email: 'parv@orbitlabs.example', name: 'Parv Patel' },
  });
  const maya = await prisma.user.upsert({
    where: { email: 'maya@orbitlabs.example' },
    update: { name: 'Maya Chen' },
    create: { id: 'u-maya', email: 'maya@orbitlabs.example', name: 'Maya Chen' },
  });

  await prisma.workspace.upsert({
    where: { organizationId_slug: { organizationId: organization.id, slug: 'orbit-labs' } },
    update: { name: 'Orbit Labs' },
    create: { organizationId: organization.id, name: 'Orbit Labs', slug: 'orbit-labs' },
  });

  for (const [userId, role] of [[parv.id, 'OWNER'], [maya.id, 'MEMBER']] as const) {
    await prisma.workspaceMember.upsert({
      where: { organizationId_userId: { organizationId: organization.id, userId } },
      update: { role },
      create: { organizationId: organization.id, userId, role },
    });
  }

  const project = await prisma.project.upsert({
    where: { organizationId_key: { organizationId: organization.id, key: 'NOVA' } },
    update: { name: 'Nova launch', progress: 72 },
    create: { organizationId: organization.id, key: 'NOVA', name: 'Nova launch', description: 'Coordinate the public release and onboarding loop.', progress: 72, leadId: maya.id },
  });

  await prisma.issue.upsert({
    where: { organizationId_identifier: { organizationId: organization.id, identifier: 'NOVA-1042' } },
    update: { title: 'Tighten the first-run workspace tour', status: 'PROGRESS' },
    create: { organizationId: organization.id, projectId: project.id, identifier: 'NOVA-1042', title: 'Tighten the first-run workspace tour', status: 'PROGRESS', priority: 'HIGH', type: 'FEATURE', assigneeId: parv.id, reporterId: parv.id, storyPoints: 5 },
  });

  console.log(`Seeded ${organization.name} with a safe demo workspace.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
}).finally(async () => {
  await prisma.$disconnect();
});

import { describe, expect, it } from 'vitest';
import { getOverview } from './data.js';

describe('TaskFlow demo repository', () => {
  it('returns an explicitly scoped organization with tenant-owned work', () => {
    const overview = getOverview();
    expect(overview.organization.id).toBe('org-orbit');
    expect(overview.projects.every((project) => project.id)).toBe(true);
    expect(overview.issues.every((issue) => issue.projectKey)).toBe(true);
  });
});

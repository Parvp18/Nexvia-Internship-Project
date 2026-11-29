import type { Issue, OverviewResponse, Project } from '../shared/types';

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const request = async <T,>(url: string, options: RequestInit = {}): Promise<T> => {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12_000);
  try {
    const response = await fetch(url, {
      ...options,
      signal: options.signal || controller.signal,
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...options.headers },
    });
    const contentType = response.headers.get('content-type') || '';
    const payload = contentType.includes('application/json') ? await response.json().catch(() => null) : await response.text().catch(() => '');
    if (!response.ok) {
      const message = typeof payload === 'object' && payload && 'error' in payload && typeof payload.error === 'string'
        ? payload.error
        : `Request failed (${response.status})`;
      throw new ApiError(message, response.status);
    }
    return payload as T;
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw new ApiError('The request timed out. Please try again.', 408);
    if (error instanceof ApiError) throw error;
    throw new ApiError('Unable to reach TaskFlow right now. Please try again.', 0);
  } finally {
    window.clearTimeout(timeout);
  }
};

export const api = {
  overview: () => request<OverviewResponse>('/api/overview'),
  projects: () => request<{ projects: Project[] }>('/api/projects'),
  issues: (params?: { search?: string; status?: string }) => {
    const query = new URLSearchParams();
    if (params?.search) query.set('search', params.search);
    if (params?.status) query.set('status', params.status);
    return request<{ issues: Issue[] }>(`/api/issues?${query.toString()}`);
  },
  updateIssue: (id: string, update: Partial<Pick<Issue, 'status' | 'priority'>>) => request<{ issue: Issue }>(`/api/issues/${id}`, { method: 'PATCH', body: JSON.stringify(update) }),
  createIssue: (title: string) => request<{ issue: Issue }>('/api/issues', { method: 'POST', body: JSON.stringify({ title }) }),
};

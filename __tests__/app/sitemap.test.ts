import sitemap from '@/app/sitemap'

describe('sitemap', () => {
  it('returns a non-empty array of sitemap entries', () => {
    const result = sitemap()
    expect(Array.isArray(result)).toBe(true)
    expect(result.length).toBeGreaterThan(0)
  })

  it('first entry is the base URL with highest priority', () => {
    const result = sitemap()
    expect(result[0].url).toBe('https://george1.space')
    expect(result[0].priority).toBe(1)
  })

  it('all entries have required properties', () => {
    const result = sitemap()
    result.forEach((entry) => {
      expect(entry).toHaveProperty('url')
      expect(entry).toHaveProperty('lastModified')
      expect(entry).toHaveProperty('changeFrequency')
      expect(entry).toHaveProperty('priority')
    })
  })

  it('all URLs use the correct base domain', () => {
    const result = sitemap()
    result.forEach((entry) => {
      expect(entry.url).toContain('george1.space')
    })
  })

  it('priorities are between 0 and 1', () => {
    const result = sitemap()
    result.forEach((entry) => {
      expect(entry.priority).toBeGreaterThanOrEqual(0)
      expect(entry.priority).toBeLessThanOrEqual(1)
    })
  })

  it('includes entries for key sections', () => {
    const result = sitemap()
    const urls = result.map((e) => e.url)
    expect(urls.some((u) => u.includes('#about'))).toBe(true)
    expect(urls.some((u) => u.includes('#skills'))).toBe(true)
    expect(urls.some((u) => u.includes('#projects'))).toBe(true)
    expect(urls.some((u) => u.includes('#contact'))).toBe(true)
  })

  it('changeFrequency values are valid', () => {
    const validFrequencies = ['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never']
    const result = sitemap()
    result.forEach((entry) => {
      expect(validFrequencies).toContain(entry.changeFrequency)
    })
  })

  it('projects section has weekly frequency', () => {
    const result = sitemap()
    const projectsEntry = result.find((e) => e.url.includes('#projects'))
    expect(projectsEntry?.changeFrequency).toBe('weekly')
  })
})

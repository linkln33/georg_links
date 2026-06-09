import robots from '@/app/robots'

describe('robots', () => {
  it('returns a valid robots configuration', () => {
    const result = robots()
    expect(result).toHaveProperty('rules')
    expect(result).toHaveProperty('sitemap')
  })

  it('allows all user agents', () => {
    const result = robots()
    expect(result.rules).toEqual(
      expect.objectContaining({
        userAgent: '*',
      })
    )
  })

  it('allows root path', () => {
    const result = robots()
    const rules = Array.isArray(result.rules) ? result.rules[0] : result.rules
    expect(rules.allow).toBe('/')
  })

  it('disallows /private/', () => {
    const result = robots()
    const rules = Array.isArray(result.rules) ? result.rules[0] : result.rules
    expect(rules.disallow).toBe('/private/')
  })

  it('has sitemap pointing to the correct domain', () => {
    const result = robots()
    expect(result.sitemap).toContain('george1.space')
    expect(result.sitemap).toContain('sitemap.xml')
  })
})

import { cn, getSitePreview, skillsData, projectsData, socialLinks } from '@/lib/utils'

describe('cn', () => {
  it('merges class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar')
  })

  it('handles conditional classes', () => {
    expect(cn('base', false && 'hidden', 'extra')).toBe('base extra')
  })

  it('deduplicates conflicting Tailwind classes', () => {
    expect(cn('p-4', 'p-2')).toBe('p-2')
  })

  it('returns empty string for no inputs', () => {
    expect(cn()).toBe('')
  })

  it('handles undefined and null values', () => {
    expect(cn('a', undefined, null, 'b')).toBe('a b')
  })

  it('merges arrays of classes', () => {
    expect(cn(['foo', 'bar'])).toBe('foo bar')
  })
})

describe('getSitePreview', () => {
  it('returns a thum.io URL with the encoded site URL', () => {
    const url = 'https://example.com'
    const result = getSitePreview(url)
    expect(result).toContain('image.thum.io')
    expect(result).toContain(encodeURIComponent(url))
  })

  it('encodes special characters in the URL', () => {
    const url = 'https://example.com/path?q=hello world&foo=bar'
    const result = getSitePreview(url)
    expect(result).toContain(encodeURIComponent(url))
  })

  it('includes width and crop parameters', () => {
    const result = getSitePreview('https://example.com')
    expect(result).toContain('width/600')
    expect(result).toContain('crop/800')
  })
})

describe('skillsData', () => {
  it('is a non-empty array', () => {
    expect(Array.isArray(skillsData)).toBe(true)
    expect(skillsData.length).toBeGreaterThan(0)
  })

  it('each skill has required properties', () => {
    skillsData.forEach((skill) => {
      expect(skill).toHaveProperty('name')
      expect(skill).toHaveProperty('level')
      expect(skill).toHaveProperty('color')
      expect(typeof skill.name).toBe('string')
      expect(typeof skill.level).toBe('number')
      expect(typeof skill.color).toBe('string')
    })
  })

  it('all skill levels are between 0 and 100', () => {
    skillsData.forEach((skill) => {
      expect(skill.level).toBeGreaterThanOrEqual(0)
      expect(skill.level).toBeLessThanOrEqual(100)
    })
  })

  it('all skill colors are CSS gradients', () => {
    skillsData.forEach((skill) => {
      expect(skill.color).toMatch(/^linear-gradient/)
    })
  })

  it('has no duplicate skill names', () => {
    const names = skillsData.map((s) => s.name)
    expect(new Set(names).size).toBe(names.length)
  })
})

describe('projectsData', () => {
  it('is a non-empty array', () => {
    expect(Array.isArray(projectsData)).toBe(true)
    expect(projectsData.length).toBeGreaterThan(0)
  })

  it('each project has required properties', () => {
    projectsData.forEach((project) => {
      expect(project).toHaveProperty('id')
      expect(project).toHaveProperty('title')
      expect(project).toHaveProperty('description')
      expect(project).toHaveProperty('image')
      expect(project).toHaveProperty('tech')
      expect(project).toHaveProperty('github')
      expect(project).toHaveProperty('demo')
      expect(project).toHaveProperty('featured')
    })
  })

  it('all project IDs are unique', () => {
    const ids = projectsData.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('all project tech arrays are non-empty', () => {
    projectsData.forEach((project) => {
      expect(Array.isArray(project.tech)).toBe(true)
      expect(project.tech.length).toBeGreaterThan(0)
    })
  })

  it('all github URLs are valid GitHub URLs', () => {
    projectsData.forEach((project) => {
      expect(project.github).toMatch(/^https:\/\/github\.com\//)
    })
  })

  it('all demo URLs start with https', () => {
    projectsData.forEach((project) => {
      expect(project.demo).toMatch(/^https:\/\//)
    })
  })
})

describe('socialLinks', () => {
  it('is a non-empty array', () => {
    expect(Array.isArray(socialLinks)).toBe(true)
    expect(socialLinks.length).toBeGreaterThan(0)
  })

  it('each link has name, url, and icon', () => {
    socialLinks.forEach((link) => {
      expect(link).toHaveProperty('name')
      expect(link).toHaveProperty('url')
      expect(link).toHaveProperty('icon')
      expect(typeof link.name).toBe('string')
      expect(typeof link.url).toBe('string')
      expect(typeof link.icon).toBe('string')
    })
  })

  it('has no duplicate link names', () => {
    const names = socialLinks.map((l) => l.name)
    expect(new Set(names).size).toBe(names.length)
  })

  it('all URLs are valid (start with http or mailto)', () => {
    socialLinks.forEach((link) => {
      expect(link.url).toMatch(/^(https?:\/\/|mailto:)/)
    })
  })

  it('includes essential social platforms', () => {
    const names = socialLinks.map((l) => l.name)
    expect(names).toContain('GitHub')
    expect(names).toContain('LinkedIn')
  })
})

import { structuredData } from '@/components/seo/structured-data'

describe('structuredData', () => {
  it('has correct JSON-LD context', () => {
    expect(structuredData['@context']).toBe('https://schema.org')
  })

  it('has type Person', () => {
    expect(structuredData['@type']).toBe('Person')
  })

  it('has a name', () => {
    expect(structuredData.name).toBe('George Links')
  })

  it('has a job title', () => {
    expect(structuredData.jobTitle).toBe('Full Stack Developer')
  })

  it('has a non-empty description', () => {
    expect(typeof structuredData.description).toBe('string')
    expect(structuredData.description.length).toBeGreaterThan(0)
  })

  it('has a valid URL', () => {
    expect(structuredData.url).toMatch(/^https:\/\//)
  })

  it('has a valid image URL', () => {
    expect(structuredData.image).toMatch(/^https:\/\//)
  })

  it('has sameAs with social profiles', () => {
    expect(Array.isArray(structuredData.sameAs)).toBe(true)
    expect(structuredData.sameAs.length).toBeGreaterThan(0)
    structuredData.sameAs.forEach((url: string) => {
      expect(url).toMatch(/^https:\/\//)
    })
  })

  it('has knowsAbout as a non-empty array of strings', () => {
    expect(Array.isArray(structuredData.knowsAbout)).toBe(true)
    expect(structuredData.knowsAbout.length).toBeGreaterThan(0)
    structuredData.knowsAbout.forEach((item: string) => {
      expect(typeof item).toBe('string')
    })
  })

  it('has hasOccupation with required fields', () => {
    expect(structuredData.hasOccupation).toBeDefined()
    expect(structuredData.hasOccupation['@type']).toBe('Occupation')
    expect(structuredData.hasOccupation.name).toBeDefined()
    expect(Array.isArray(structuredData.hasOccupation.skills)).toBe(true)
    expect(structuredData.hasOccupation.skills.length).toBeGreaterThan(0)
  })

  it('has alumniOf and worksFor', () => {
    expect(structuredData.alumniOf).toBeDefined()
    expect(structuredData.alumniOf['@type']).toBe('Organization')
    expect(structuredData.worksFor).toBeDefined()
    expect(structuredData.worksFor['@type']).toBe('Organization')
  })

  it('serializes to valid JSON', () => {
    const json = JSON.stringify(structuredData)
    expect(() => JSON.parse(json)).not.toThrow()
  })
})

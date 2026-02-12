describe('Project Configuration', () => {
  describe('TypeScript Configuration', () => {
    it('should have path alias configured', () => {
      const tsconfig = require('../tsconfig.json')
      expect(tsconfig.compilerOptions.paths).toBeDefined()
      expect(tsconfig.compilerOptions.paths['@/*']).toEqual(['./*'])
    })
    it('should have strict mode enabled', () => {
      const tsconfig = require('../tsconfig.json')
      expect(tsconfig.compilerOptions.strict).toBe(true)
    })
    it('should have jsx preserve for Next.js', () => {
      const tsconfig = require('../tsconfig.json')
      expect(tsconfig.compilerOptions.jsx).toBe('preserve')
    })
  })
  describe('Package.json Configuration', () => {
    it('should have required dependencies', () => {
      const packageJson = require('../package.json')
      expect(packageJson.dependencies.next).toBeDefined()
      expect(packageJson.dependencies.react).toBeDefined()
      expect(packageJson.dependencies['react-dom']).toBeDefined()
    })
    it('should have required dev dependencies', () => {
      const packageJson = require('../package.json')
      expect(packageJson.devDependencies.jest).toBeDefined()
      expect(packageJson.devDependencies['jest-environment-jsdom']).toBeDefined()
      expect(packageJson.devDependencies['@testing-library/jest-dom']).toBeDefined()
      expect(packageJson.devDependencies['@testing-library/react']).toBeDefined()
      expect(packageJson.devDependencies.typescript).toBeDefined()
      expect(packageJson.devDependencies.tailwindcss).toBeDefined()
    })
    it('should have build scripts configured', () => {
      const packageJson = require('../package.json')
      expect(packageJson.scripts.build).toBe('next build')
      expect(packageJson.scripts.dev).toBe('next dev')
      expect(packageJson.scripts.test).toBe('jest')
    })
  })
  describe('Next.js Configuration', () => {
    it('should have reactStrictMode enabled', () => {
      const nextConfig = require('../next.config.js')
      expect(nextConfig.reactStrictMode).toBe(true)
    })
  })
  describe('Jest Configuration', () => {
    it('should have jest.config.js file', () => {
      const fs = require('fs')
      expect(fs.existsSync('./jest.config.js')).toBe(true)
    })
    it('should have jest.setup.js file', () => {
      const fs = require('fs')
      expect(fs.existsSync('./jest.setup.js')).toBe(true)
    })
  })
  describe('PostCSS Configuration', () => {
    it('should have postcss.config.js file', () => {
      const fs = require('fs')
      expect(fs.existsSync('./postcss.config.js')).toBe(true)
    })
  })
  describe('Tailwind Configuration', () => {
    it('should have tailwind.config.ts file', () => {
      const fs = require('fs')
      expect(fs.existsSync('./tailwind.config.ts')).toBe(true)
    })
  })
})

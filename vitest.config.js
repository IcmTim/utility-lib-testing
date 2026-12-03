// Vitest configuration: where tests live and how coverage is reported.
// "text" prints coverage to the console (visible in GitHub Actions),
// "lcov" creates coverage/lcov.info which is uploaded to Coveralls.
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['test/**/*.test.js'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      include: ['src/**/*.js'],
      // Generate the report even if some tests fail
      reportOnFailure: true,
    },
  },
});

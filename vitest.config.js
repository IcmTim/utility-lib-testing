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
      // Only the files that contain the 10 tested functions (MoSCoW "Must")
      // are included; Should/Could/Won't files are intentionally excluded.
      include: [
        'src/math/basicMathUtils.js',
        'src/math/statisticsUtils.js',
        'src/math/roundingUtils.js',
        'src/logic/rangeUtils.js',
        'src/validation/numberValidationUtils.js',
        'src/conversion/stringConversionUtils.js',
        'src/validation/emailValidationUtils.js',
        'src/validation/passwordValidationUtils.js',
        'src/arrays/sortArrayUtils.js',
      ],
      // Generate the report even if some tests fail
      reportOnFailure: true,
    },
  },
});

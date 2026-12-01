const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function optimizeDir(sourceDir, outputDir, maxWidth, maxHeight, quality) {
  if (!fs.existsSync(sourceDir)) return;
  fs.mkdirSync(outputDir, { recursive: true });

  const files = fs
    .readdirSync(sourceDir)
    .filter((f) => /\.(png|jpg|jpeg)$/i.test(f));

  if (files.length === 0) return;

  console.log(`Optimizing ${files.length} image(s) in ${sourceDir}...`);

  for (const file of files) {
    const inputPath = path.join(sourceDir, file);
    const outputName = file.replace(/\.(png|jpg|jpeg)$/i, '.webp');
    const outputPath = path.join(outputDir, outputName);

    try {
      await sharp(inputPath)
        .resize(maxWidth, maxHeight, {
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({ quality })
        .toFile(outputPath);

      const originalStats = fs.statSync(inputPath);
      const optimizedStats = fs.statSync(outputPath);
      console.log(
        `  ✓ ${file} -> ${outputName} (${(originalStats.size / 1024).toFixed(1)}KB -> ${(optimizedStats.size / 1024).toFixed(1)}KB)`
      );
    } catch (error) {
      console.error(`  ✗ Error processing ${file}:`, error.message);
    }
  }
}

async function main() {
  await optimizeDir('./public/certificates', './public/certificates/optimized', 800, 600, 85);
  await optimizeDir('./public/projects', './public/projects/optimized', 1200, 800, 82);
}

main();

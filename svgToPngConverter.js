const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// 设置SVG文件目录
const svgDir = path.join(__dirname, 'images');

// 确保目录存在
if (!fs.existsSync(svgDir)) {
  console.error('SVG目录不存在');
  process.exit(1);
}

// 读取目录中的所有SVG文件
fs.readdir(svgDir, (err, files) => {
  if (err) {
    console.error('读取目录失败:', err);
    process.exit(1);
  }

  // 筛选出SVG文件
  const svgFiles = files.filter(file => path.extname(file).toLowerCase() === '.svg');
  
  if (svgFiles.length === 0) {
    console.log('没有找到SVG文件');
    process.exit(0);
  }

  console.log(`找到 ${svgFiles.length} 个SVG文件，开始转换...`);
  
  // 转换进度计数
  let convertedCount = 0;
  
  // 批量转换SVG为PNG
  svgFiles.forEach(svgFile => {
    const svgPath = path.join(svgDir, svgFile);
    const pngFile = path.join(svgDir, path.basename(svgFile, '.svg') + '.png');
    
    // 读取SVG文件并转换为PNG
    sharp(svgPath)
      .png()
      .toFile(pngFile)
      .then(() => {
        console.log(`转换成功: ${svgFile} -> ${path.basename(pngFile)}`);
        convertedCount++;
        
        // 检查是否所有文件都已转换完成
        if (convertedCount === svgFiles.length) {
          console.log('所有SVG文件已成功转换为PNG格式！');
        }
      })
      .catch(err => {
        console.error(`转换失败: ${svgFile}`, err);
      });
  });
});
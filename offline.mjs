// Optional single-file export. Requires only Node.js.
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=file=>readFileSync(file,'utf8')
const html=read('index.html')
 .replace(/<link rel="stylesheet" href="viewer\.css(?:\?v=[\w.-]+)?">/,()=>'<style>'+read('viewer.css')+'</style>')
 .replace(/<script src="([\w.-]+)(?:\?v=[\w.-]+)?"><\/script>/g,(_,name)=>'<script>'+read(name).replace(/<\/script/gi,'<\\/script')+'</script>')
 .replace('data-src="coronal-rain.mp4"',()=> 'data-src="data:video/mp4;base64,'+readFileSync('coronal-rain.mp4').toString('base64')+'"')
 .replace('</head>',()=> '<!--\n'+read('LICENSES.txt').replaceAll('--','—')+'\n-->\n</head>')
mkdirSync('dist',{recursive:true})
writeFileSync('dist/Sansar-3D.html',html)
console.log('dist/Sansar-3D.html')


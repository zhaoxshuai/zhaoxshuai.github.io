// 全量迁移：本地 27 篇 md（uploads）+ 线上缺失 6 篇（旧站 HTML 提取）-> src/data/bodies.json
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { marked } from 'marked';
import { parseHTML } from 'linkedom';

const uploads = '/home/hatch/uploads';
const byName = {};
for (const d of readdirSync(uploads)) {
  const dir = `${uploads}/${d}`;
  try {
    for (const f of readdirSync(dir)) if (f.endsWith('.md')) byName[f] = `${dir}/${f}`;
  } catch {}
}

// slug -> 本地 md 文件名
const localMap = {
  cas: 'CAS.md', 'kafka-setup': '1.搭建.md', 'mongodb-create': '1.创建数据库.md',
  'oop-objects': '第一章 对象的概念.md', recursion: '递归.md', 'time-complexity': '时间复杂度.md',
  'nginx-config': 'nginx配置.md', 'mysql-password': '1.创建密码并登陆.md',
  'mysql-install': '0.安装mysql.md', 'jdk-install': '1、安装JDK.md',
  'ftp-restart': '6.重启vsftpd服务器.md', 'ftp-auth': '5.用户鉴权.md', 'ftp-port': '4.配置端口.md',
  'ftp-user-config': '3.配置用户.md', 'ftp-user': '2.ftp用户.md', 'ftp-install': '1.安装vsftpd.md',
  'server-remote': '远程连接服务器.md', 'server-view': '查看购买的服务器.md',
  'server-build': '搭建服务器.md', 'ftp-intro': '0.FTP介绍.md',
  'springcloud-intro': '0.什么是springcloud.md', 'springcloud-eureka-ha': '3将Eureka改造为高可用集群.md',
  'springcloud-provider': '2.创建服务提供者并在Eureka进行注册.md',
  'springcloud-parent': '1.父子项目搭建.md', 'springcloud-remote': '4.远程调用服务.md',
  'springcloud-hystrix': '5.熔断器Hystrix的使用+ 可视化监控Dashboard和Turbine.md',
};
// slug -> 旧站 HTML 路径（缺失 6 篇；springcloud-config 本地为空文件，也从旧站取）
const oldMap = {
  redis2: '2020/10/27/Redis/redis2/index.html',
  collection: '2020/09/24/On Java8/集合/index.html',
  redis: '2020/09/23/Redis/Redis/index.html',
  nosql: '2020/09/21/Redis/NoSQL/index.html',
  'control-flow': '2020/09/09/On Java8/控制流/index.html',
  'hello-world': '2020/09/07/hello-world/index.html',
  'springcloud-config': '2020/04/30/SpringCloud/6.配置中心Spring Cloud Config初体验/index.html',
};

const clean = html => html
  .replaceAll('/images/blogimg/', '/blogimg/')
  .replaceAll('images/blogimg/', '/blogimg/')
  .replace(/<a class="headerlink"[^>]*>.*?<\/a>/g, '');

const bodies = {};
for (const [slug, name] of Object.entries(localMap)) {
  if (!byName[name]) { console.error('MISSING local', slug, name); continue; }
  let md = readFileSync(byName[name], 'utf8');
  md = md.replace(/^---[\s\S]*?---\s*/m, ''); // 去 frontmatter（含空的）
  bodies[slug] = clean(await marked.parse(md));
}
for (const [slug, rel] of Object.entries(oldMap)) {
  const path = `/tmp/zhaoxshuai-old/${rel}`;
  if (!existsSync(path)) { console.error('MISSING old', slug, rel); continue; }
  const { document } = parseHTML(readFileSync(path, 'utf8'));
  const el = document.querySelector('.markdown-body');
  if (!el) { console.error('NO BODY', slug); continue; }
  // 去掉页脚协议/上一篇下一篇等非正文节点
  el.querySelectorAll('.post-copyright, .post-prevnext, script, style, link').forEach(n => n.remove());
  let html = clean(el.innerHTML).trim();
  if (slug === 'hello-world' && html.length < 50) html = '<p>Hey, password is required here.</p><p>（2020 年的第一篇，当时设了密码，原文已不可见。六年后重启博客，就从这里重新开始。）</p>';
  bodies[slug] = html;
}
writeFileSync('src/data/bodies.json', JSON.stringify(bodies, null, 1));
console.log('bodies:', Object.keys(bodies).length);
for (const [k, v] of Object.entries(bodies)) console.log(k, v.length);

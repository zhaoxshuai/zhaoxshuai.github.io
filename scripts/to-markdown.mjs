// 一次性：把 33 篇转成 src/content/posts/*.md（Obsidian 直接编辑）
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import TurndownService from 'turndown';

const postsTs = readFileSync('src/data/posts.ts', 'utf8');
const posts = [...postsTs.matchAll(/\{ slug: '([^']+)', title: '([^']+)', date: '([^']+)', category: '([^']+)', oldPath: '([^']+)' \}/g)]
  .map(m => ({ slug: m[1], title: m[2], date: m[3], category: m[4], oldPath: m[5] }));
console.log('posts', posts.length);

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
const byName = {};
for (const d of readdirSync('/home/hatch/uploads')) {
  try { for (const f of readdirSync(`/home/hatch/uploads/${d}`)) if (f.endsWith('.md')) byName[f] = `/home/hatch/uploads/${d}/${f}`; } catch {}
}
const bodies = JSON.parse(readFileSync('src/data/bodies.json', 'utf8'));
const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced' }); td.keep(['table']);
mkdirSync('src/content/posts', { recursive: true });
for (const p of posts) {
  let md;
  if (localMap[p.slug] && byName[localMap[p.slug]]) {
    md = readFileSync(byName[localMap[p.slug]], 'utf8').replace(/^---[\s\S]*?---\s*/m, '');
    md = md.replaceAll('/images/blogimg/', '/blogimg/').replaceAll('images/blogimg/', '/blogimg/');
  } else {
    md = td.turndown(bodies[p.slug] || '');
  }
  const fm = `---\ntitle: "${p.title.replaceAll('"', "'")}"\ndate: ${p.date}\ncategory: "${p.category}"\nslug: "${p.slug}"\noldPath: "${p.oldPath}"\n---\n\n`;
  writeFileSync(`src/content/posts/${p.slug}.md`, fm + md.trim() + '\n');
}
console.log('written', readdirSync('src/content/posts').length);

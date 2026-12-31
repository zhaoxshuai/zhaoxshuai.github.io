import bodies from './bodies.json';

export interface Post {
  slug: string;
  title: string;
  date: string;
  category: string;
  oldPath: string;
  body?: string;
}

// 33 篇旧文清单（2020，来自线上站目录核实）；body 为已迁入原文的样例篇
export const posts: Post[] = [
  { slug: 'redis2', title: 'Redis数据类型及操作', date: '2020-10-27', category: 'Redis', oldPath: '/2020/10/27/Redis/redis2/' },
  { slug: 'collection', title: '集合', date: '2020-09-24', category: 'On Java8', oldPath: '/2020/09/24/On Java8/集合/' },
  { slug: 'redis', title: 'Redis数据类型及操作', date: '2020-09-23', category: 'Redis', oldPath: '/2020/09/23/Redis/Redis/' },
  { slug: 'nosql', title: 'NoSQL介绍', date: '2020-09-21', category: 'Redis', oldPath: '/2020/09/21/Redis/NoSQL/' },
  { slug: 'control-flow', title: '控制流', date: '2020-09-09', category: 'On Java8', oldPath: '/2020/09/09/On Java8/控制流/' },
  { slug: 'hello-world', title: 'Hello World', date: '2020-09-07', category: '随笔', oldPath: '/2020/09/07/hello-world/' },
  { slug: 'cas', title: 'CAS', date: '2020-09-03', category: '高并发', oldPath: '/2020/09/03/高并发/CAS/' },
  { slug: 'kafka-setup', title: 'Kafka 搭建', date: '2020-09-01', category: 'Kafka', oldPath: '/2020/09/01/kafka/1.搭建/' },
  { slug: 'mongodb-create', title: 'MongoDB 创建数据库', date: '2020-09-01', category: 'MongoDB', oldPath: '/2020/09/01/MongoDB/1.创建数据库/' },
  { slug: 'oop-objects', title: '第一章 对象的概念', date: '2020-08-31', category: 'On Java8', oldPath: '/2020/08/31/On Java8/第一章 对象的概念/' },
  { slug: 'recursion', title: '递归', date: '2020-08-27', category: '算法', oldPath: '/2020/08/27/算法/递归/' },
  { slug: 'time-complexity', title: '时间复杂度', date: '2020-07-29', category: '算法', oldPath: '/2020/07/29/算法/时间复杂度/' },
  { slug: 'springcloud-config', title: '6.配置中心 Spring Cloud Config 初体验', date: '2020-04-30', category: 'SpringCloud', oldPath: '/2020/04/30/SpringCloud/6.配置中心Spring Cloud Config初体验/' },
  { slug: 'springcloud-hystrix', title: '5.熔断器 Hystrix 的使用', date: '2020-04-30', category: 'SpringCloud', oldPath: '/2020/04/30/SpringCloud/5.熔断器Hystrix的使用+ 可视化监控Dashboard和Turbine/' },
  { slug: 'springcloud-remote', title: '4.远程调用服务', date: '2020-04-30', category: 'SpringCloud', oldPath: '/2020/04/30/SpringCloud/4.远程调用服务/' },
  { slug: 'nginx-config', title: 'Nginx 配置', date: '2020-04-27', category: '服务器', oldPath: '/2020/04/27/服务器/Nginx/nginx配置/' },
  { slug: 'mysql-password', title: 'MySQL 创建密码并登陆', date: '2020-04-27', category: '服务器', oldPath: '/2020/04/27/服务器/MySQL/1.创建密码并登陆/' },
  { slug: 'mysql-install', title: '安装 MySQL', date: '2020-04-27', category: '服务器', oldPath: '/2020/04/27/服务器/MySQL/0.安装mysql/' },
  { slug: 'jdk-install', title: '安装 JDK', date: '2020-04-27', category: '服务器', oldPath: '/2020/04/27/服务器/JDK/1、安装JDK/' },
  { slug: 'ftp-restart', title: 'FTP 6.重启 vsftpd 服务器', date: '2020-04-25', category: '服务器', oldPath: '/2020/04/25/服务器/FTP/6.重启vsftpd服务器/' },
  { slug: 'ftp-auth', title: 'FTP 5.用户鉴权', date: '2020-04-25', category: '服务器', oldPath: '/2020/04/25/服务器/FTP/5.用户鉴权/' },
  { slug: 'ftp-port', title: 'FTP 4.配置端口', date: '2020-04-25', category: '服务器', oldPath: '/2020/04/25/服务器/FTP/4.配置端口/' },
  { slug: 'ftp-user-config', title: 'FTP 3.配置用户', date: '2020-04-25', category: '服务器', oldPath: '/2020/04/25/服务器/FTP/3.配置用户/' },
  { slug: 'ftp-user', title: 'FTP 2.ftp用户', date: '2020-04-25', category: '服务器', oldPath: '/2020/04/25/服务器/FTP/2.ftp用户/' },
  { slug: 'ftp-install', title: 'FTP 1.安装 vsftpd', date: '2020-04-25', category: '服务器', oldPath: '/2020/04/25/服务器/FTP/1.安装vsftpd/' },
  { slug: 'server-remote', title: '远程连接服务器', date: '2020-04-24', category: '服务器', oldPath: '/2020/04/24/服务器/准备工作/远程连接服务器/' },
  { slug: 'server-view', title: '查看购买的服务器', date: '2020-04-24', category: '服务器', oldPath: '/2020/04/24/服务器/准备工作/查看购买的服务器/' },
  { slug: 'server-build', title: '搭建服务器', date: '2020-04-24', category: '服务器', oldPath: '/2020/04/24/服务器/准备工作/搭建服务器/' },
  { slug: 'ftp-intro', title: 'FTP 0.FTP介绍', date: '2020-04-24', category: '服务器', oldPath: '/2020/04/24/服务器/FTP/0.FTP介绍/' },
  { slug: 'springcloud-intro', title: '0.什么是 SpringCloud', date: '2020-04-20', category: 'SpringCloud', oldPath: '/2020/04/20/SpringCloud/0.什么是springcloud/' },
  { slug: 'springcloud-eureka-ha', title: '3.将 Eureka 改造为高可用集群', date: '2020-04-18', category: 'SpringCloud', oldPath: '/2020/04/18/SpringCloud/3将Eureka改造为高可用集群/' },
  { slug: 'springcloud-provider', title: '2.创建服务提供者并在 Eureka 进行注册', date: '2020-04-15', category: 'SpringCloud', oldPath: '/2020/04/15/SpringCloud/2.创建服务提供者并在Eureka进行注册/' },
  { slug: 'springcloud-parent', title: '1.父子项目搭建', date: '2020-04-15', category: 'SpringCloud', oldPath: '/2020/04/15/SpringCloud/1.父子项目搭建/' },
];

for (const p of posts) p.body = (bodies as Record<string,string>)[p.slug] || '<p>这篇原文当年就是空的，留个位置，纪念一下未写完的 2020。</p>';
